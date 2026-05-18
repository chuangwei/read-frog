import type { SavedItemType } from "@/types/saved-item"
import { Entity } from "dexie"

export default class SavedItem extends Entity {
  id!: string
  type!: SavedItemType
  sourceText!: string
  translatedText?: string | null
  explanation?: string | null
  note?: string | null
  url?: string | null
  title?: string | null
  contextText?: string | null
  videoTimeMs?: number | null
  screenshotDataUrl?: string | null
  screenshotCapturedAt?: Date | null
  tags!: string[]
  createdAt!: Date
  updatedAt!: Date
}
