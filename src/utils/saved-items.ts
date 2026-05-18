import type {
  SavedItem,
  SavedItemCreateInput,
  SavedItemListQuery,
  SavedItemUpdateInput,
} from "@/types/saved-item"
import { getRandomUUID } from "@/utils/crypto-polyfill"
import { db } from "@/utils/db/dexie/db"

const DEFAULT_SAVED_ITEMS_LIMIT = 200

function normalizeText(value: string | null | undefined): string | null {
  const normalized = value?.trim()
  return normalized || null
}

function normalizeTags(tags: string[] | null | undefined): string[] {
  if (!Array.isArray(tags)) {
    return []
  }

  const seen = new Set<string>()
  const normalizedTags: string[] = []

  for (const tag of tags) {
    const normalized = tag.trim()
    const key = normalized.toLowerCase()
    if (!normalized || seen.has(key)) {
      continue
    }
    seen.add(key)
    normalizedTags.push(normalized)
  }

  return normalizedTags
}

function safeParseUrl(value: string | null | undefined): URL | null {
  if (!value) {
    return null
  }

  try {
    return new URL(value)
  }
  catch {
    return null
  }
}

function getComparablePageUrl(value: string | null | undefined): string | null {
  const url = safeParseUrl(value)
  if (!url) {
    return null
  }

  return `${url.origin}${url.pathname}`
}

function isSamePageUrl(left: string | null | undefined, right: string | null | undefined): boolean {
  const leftPageUrl = getComparablePageUrl(left)
  const rightPageUrl = getComparablePageUrl(right)
  return !!leftPageUrl && leftPageUrl === rightPageUrl
}

function createSearchHaystack(item: SavedItem): string {
  return [
    item.sourceText,
    item.translatedText,
    item.explanation,
    item.note,
    item.title,
    item.contextText,
    ...item.tags,
  ]
    .filter((value): value is string => typeof value === "string" && value.length > 0)
    .join("\n")
    .toLowerCase()
}

function matchesQuery(item: SavedItem, query: SavedItemListQuery): boolean {
  if (query.type && item.type !== query.type) {
    return false
  }

  if (query.url && !isSamePageUrl(item.url, query.url)) {
    return false
  }

  const search = query.search?.trim().toLowerCase()
  if (search && !createSearchHaystack(item).includes(search)) {
    return false
  }

  return true
}

export async function createSavedItem(input: SavedItemCreateInput): Promise<SavedItem> {
  const sourceText = normalizeText(input.sourceText)
  if (!sourceText) {
    throw new Error("Cannot save an empty item")
  }

  const now = new Date()
  const item: SavedItem = {
    id: getRandomUUID(),
    type: input.type,
    sourceText,
    translatedText: normalizeText(input.translatedText),
    explanation: normalizeText(input.explanation),
    note: normalizeText(input.note),
    url: normalizeText(input.url),
    title: normalizeText(input.title),
    contextText: normalizeText(input.contextText),
    videoTimeMs: Number.isFinite(input.videoTimeMs) ? input.videoTimeMs! : null,
    screenshotDataUrl: normalizeText(input.screenshotDataUrl),
    screenshotCapturedAt: input.screenshotCapturedAt ?? null,
    tags: normalizeTags(input.tags),
    createdAt: now,
    updatedAt: now,
  }

  await db.savedItems.put(item)
  return item
}

export async function listSavedItems(query: SavedItemListQuery = {}): Promise<SavedItem[]> {
  const limit = Math.max(1, Math.min(query.limit ?? DEFAULT_SAVED_ITEMS_LIMIT, 500))
  const items = await db.savedItems
    .orderBy("createdAt")
    .reverse()
    .toArray()

  return items
    .filter(item => matchesQuery(item, query))
    .slice(0, limit)
}

export async function updateSavedItem(id: string, patch: SavedItemUpdateInput): Promise<SavedItem | null> {
  const existing = await db.savedItems.get(id)
  if (!existing) {
    return null
  }

  const updated: SavedItem = {
    ...existing,
    translatedText: patch.translatedText === undefined ? existing.translatedText : normalizeText(patch.translatedText),
    explanation: patch.explanation === undefined ? existing.explanation : normalizeText(patch.explanation),
    note: patch.note === undefined ? existing.note : normalizeText(patch.note),
    title: patch.title === undefined ? existing.title : normalizeText(patch.title),
    contextText: patch.contextText === undefined ? existing.contextText : normalizeText(patch.contextText),
    videoTimeMs: patch.videoTimeMs === undefined
      ? existing.videoTimeMs
      : Number.isFinite(patch.videoTimeMs) ? patch.videoTimeMs! : null,
    screenshotDataUrl: patch.screenshotDataUrl === undefined ? existing.screenshotDataUrl : normalizeText(patch.screenshotDataUrl),
    screenshotCapturedAt: patch.screenshotCapturedAt === undefined ? existing.screenshotCapturedAt : patch.screenshotCapturedAt,
    tags: patch.tags === undefined ? existing.tags : normalizeTags(patch.tags),
    updatedAt: new Date(),
  }

  await db.savedItems.put(updated)
  return updated
}

export async function deleteSavedItem(id: string): Promise<void> {
  await db.savedItems.delete(id)
}
