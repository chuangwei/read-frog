export const SAVED_ITEM_TYPES = ["selection", "paragraph", "subtitle", "customAction"] as const

export type SavedItemType = (typeof SAVED_ITEM_TYPES)[number]

export interface SavedItem {
  id: string
  type: SavedItemType
  sourceText: string
  translatedText?: string | null
  explanation?: string | null
  note?: string | null
  url?: string | null
  title?: string | null
  contextText?: string | null
  videoTimeMs?: number | null
  screenshotDataUrl?: string | null
  screenshotCapturedAt?: Date | null
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface SavedItemScreenshotViewportRect {
  x: number
  y: number
  width: number
  height: number
  viewportWidth: number
  viewportHeight: number
}

export type SavedItemCreateInput = Omit<SavedItem, "id" | "createdAt" | "updatedAt"> & {
  captureScreenshot?: boolean
  screenshotViewportRect?: SavedItemScreenshotViewportRect | null
}

export type SavedItemUpdateInput = Partial<Pick<
  SavedItem,
  "translatedText" | "explanation" | "note" | "tags" | "title" | "contextText" | "videoTimeMs" | "screenshotDataUrl" | "screenshotCapturedAt"
>>

export interface SavedItemListQuery {
  search?: string
  type?: SavedItemType
  url?: string
  limit?: number
}
