import type { SavedItemCreateInput, SavedItemScreenshotViewportRect } from "@/types/saved-item"
import { browser } from "#imports"
import { logger } from "@/utils/logger"
import { onMessage } from "@/utils/message"
import {
  createSavedItem,
  deleteSavedItem,
  listSavedItems,
  updateSavedItem,
} from "@/utils/saved-items"

async function captureVisibleTabScreenshot(windowId?: number): Promise<string | null> {
  try {
    const options = {
      format: "jpeg",
      quality: 75,
    } as const

    return typeof windowId === "number"
      ? await browser.tabs.captureVisibleTab(windowId, options)
      : await browser.tabs.captureVisibleTab(options)
  }
  catch (error) {
    logger.warn("[SavedItems] Failed to capture visible tab screenshot", error)
    return null
  }
}

function encodeArrayBufferToBase64(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer)
  let binary = ""
  const chunkSize = 0x8000

  for (let index = 0; index < bytes.length; index += chunkSize) {
    const chunk = bytes.subarray(index, index + chunkSize)
    binary += String.fromCharCode(...chunk)
  }

  return btoa(binary)
}

async function blobToDataUrl(blob: Blob) {
  const buffer = await blob.arrayBuffer()
  return `data:${blob.type};base64,${encodeArrayBufferToBase64(buffer)}`
}

async function cropScreenshotDataUrl(
  screenshotDataUrl: string,
  rect: SavedItemScreenshotViewportRect,
): Promise<string> {
  const response = await fetch(screenshotDataUrl)
  const blob = await response.blob()
  const bitmap = await createImageBitmap(blob)

  try {
    const scaleX = bitmap.width / rect.viewportWidth
    const scaleY = bitmap.height / rect.viewportHeight
    const sourceX = Math.max(0, Math.round(rect.x * scaleX))
    const sourceY = Math.max(0, Math.round(rect.y * scaleY))
    const sourceWidth = Math.min(bitmap.width - sourceX, Math.round(rect.width * scaleX))
    const sourceHeight = Math.min(bitmap.height - sourceY, Math.round(rect.height * scaleY))

    if (sourceWidth <= 0 || sourceHeight <= 0 || typeof OffscreenCanvas === "undefined") {
      return screenshotDataUrl
    }

    const canvas = new OffscreenCanvas(sourceWidth, sourceHeight)
    const context = canvas.getContext("2d")
    if (!context) {
      return screenshotDataUrl
    }

    context.drawImage(
      bitmap,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      sourceWidth,
      sourceHeight,
    )

    const croppedBlob = await canvas.convertToBlob({
      type: "image/jpeg",
      quality: 0.82,
    })
    return blobToDataUrl(croppedBlob)
  }
  finally {
    bitmap.close()
  }
}

async function cropScreenshotDataUrlOrOriginal(
  screenshotDataUrl: string,
  rect: SavedItemScreenshotViewportRect | null | undefined,
) {
  if (!rect) {
    return screenshotDataUrl
  }

  try {
    return await cropScreenshotDataUrl(screenshotDataUrl, rect)
  }
  catch (error) {
    logger.warn("[SavedItems] Failed to crop visible tab screenshot", error)
    return screenshotDataUrl
  }
}

async function withOptionalScreenshot(
  input: SavedItemCreateInput,
  windowId?: number,
): Promise<SavedItemCreateInput> {
  if (!input.captureScreenshot || input.screenshotDataUrl) {
    return input
  }

  const capturedScreenshotDataUrl = await captureVisibleTabScreenshot(windowId)
  if (!capturedScreenshotDataUrl) {
    return input
  }

  const screenshotDataUrl = await cropScreenshotDataUrlOrOriginal(
    capturedScreenshotDataUrl,
    input.screenshotViewportRect,
  )
  if (!screenshotDataUrl) {
    return input
  }

  return {
    ...input,
    screenshotDataUrl,
    screenshotCapturedAt: new Date(),
  }
}

export function setupSavedItemsMessageHandlers() {
  onMessage("createSavedItem", async (message) => {
    const input = await withOptionalScreenshot(message.data, message.sender.tab?.windowId)
    return createSavedItem(input)
  })

  onMessage("listSavedItems", async (message) => {
    return listSavedItems(message.data ?? {})
  })

  onMessage("updateSavedItem", async (message) => {
    return updateSavedItem(message.data.id, message.data.patch)
  })

  onMessage("deleteSavedItem", async (message) => {
    await deleteSavedItem(message.data.id)
  })
}
