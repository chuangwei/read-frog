import type { SelectionToolbarCustomAction } from "@/types/config/selection-toolbar"
import { getChineseText } from "@/utils/chinese-text"
import { getRandomUUID } from "@/utils/crypto-polyfill"
import { createOutputSchemaField } from "./custom-action"

const T_PREFIX = "options.floatingButtonAndToolbar.selectionToolbar.customActions.templates"
type TranslationKey = string

export interface CustomActionTemplate {
  id: string
  nameKey: string
  descriptionKey: string
  icon: string
  createAction: (providerId: string) => SelectionToolbarCustomAction
}

type CustomActionTemplateDefinition = Omit<CustomActionTemplate, "nameKey" | "descriptionKey"> & {
  nameKey: TranslationKey
  descriptionKey: TranslationKey
}

export const CUSTOM_ACTION_TEMPLATES: CustomActionTemplate[] = [
  {
    id: "dictionary",
    nameKey: `${T_PREFIX}.dictionary.name`,
    descriptionKey: `${T_PREFIX}.dictionary.description`,
    icon: "tabler:book-2",
    createAction: (providerId: string): SelectionToolbarCustomAction => ({
      id: getRandomUUID(),
      name: getChineseText(`${T_PREFIX}.dictionary.name`),
      enabled: true,
      icon: "tabler:book-2",
      providerId,
      systemPrompt: getChineseText(`${T_PREFIX}.dictionary.systemPrompt`),
      prompt: getChineseText(`${T_PREFIX}.dictionary.prompt`),
      outputSchema: [
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldTerm`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldTermDescription`), "dictionary-term", true),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldPhonetic`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldPhoneticDescription`), "dictionary-phonetic"),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldPartOfSpeech`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldPartOfSpeechDescription`), "dictionary-part-of-speech"),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldDefinition`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldDefinitionDescription`), "dictionary-definition"),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldParagraphs`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldParagraphsDescription`), "dictionary-context", true),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldParagraphsTranslation`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldParagraphsTranslationDescription`), "dictionary-context-translation"),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.dictionary.fieldDifficulty`), "string", getChineseText(`${T_PREFIX}.dictionary.fieldDifficultyDescription`), "dictionary-difficulty"),
      ],
    }),
  },
  {
    id: "improve-writing",
    nameKey: `${T_PREFIX}.improveWriting.name`,
    descriptionKey: `${T_PREFIX}.improveWriting.description`,
    icon: "tabler:pencil-check",
    createAction: (providerId: string): SelectionToolbarCustomAction => ({
      id: getRandomUUID(),
      name: getChineseText(`${T_PREFIX}.improveWriting.name`),
      enabled: true,
      icon: "tabler:pencil-check",
      providerId,
      systemPrompt: getChineseText(`${T_PREFIX}.improveWriting.systemPrompt`),
      prompt: getChineseText(`${T_PREFIX}.improveWriting.prompt`),
      outputSchema: [
        createOutputSchemaField(getChineseText(`${T_PREFIX}.improveWriting.fieldErrorAnalysis`), "string", getChineseText(`${T_PREFIX}.improveWriting.fieldErrorAnalysisDescription`)),
        createOutputSchemaField(getChineseText(`${T_PREFIX}.improveWriting.fieldImprovedVersion`), "string", getChineseText(`${T_PREFIX}.improveWriting.fieldImprovedVersionDescription`)),
      ],
    }),
  },
  {
    id: "blank",
    nameKey: `${T_PREFIX}.blank.name`,
    descriptionKey: `${T_PREFIX}.blank.description`,
    icon: "tabler:sparkles",
    createAction: (providerId: string): SelectionToolbarCustomAction => ({
      id: getRandomUUID(),
      name: getChineseText(`${T_PREFIX}.blank.name`),
      enabled: true,
      icon: "tabler:sparkles",
      providerId,
      systemPrompt: "",
      prompt: "",
      outputSchema: [
        createOutputSchemaField("结果"),
      ],
    }),
  },
] satisfies CustomActionTemplateDefinition[]
