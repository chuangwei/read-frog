import { useAtom } from "jotai"
import { toast } from "sonner"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldGroup, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { MAX_CHARACTERS_PER_NODE, MAX_WORDS_PER_NODE, MIN_CHARACTERS_PER_NODE, MIN_WORDS_PER_NODE } from "@/utils/constants/translate"
import { ConfigCard } from "../../components/config-card"

export function SmallParagraphFilter() {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  const { minCharactersPerNode, minWordsPerNode } = translateConfig.page

  return (
    <ConfigCard
      id="small-paragraph-filter"
      title="小段落过滤"
      description="跳过翻译少于指定字符数或词数的文本节点（0 = 禁用）"
    >
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent className="self-center">
            <FieldLabel htmlFor="min-characters-per-node">
              最小字符数
              <HelpTooltip>少于此字符数的文本节点将不会被翻译。字符计数包含空格。</HelpTooltip>
            </FieldLabel>
          </FieldContent>
          <Input
            id="min-characters-per-node"
            className="w-40 shrink-0"
            type="number"
            min={MIN_CHARACTERS_PER_NODE}
            max={MAX_CHARACTERS_PER_NODE}
            step={1}
            value={minCharactersPerNode}
            onChange={(e) => {
              const newValue = Number(e.target.value)
              if (newValue >= MIN_CHARACTERS_PER_NODE && newValue <= MAX_CHARACTERS_PER_NODE) {
                void setTranslateConfig({
                  ...translateConfig,
                  page: {
                    ...translateConfig.page,
                    minCharactersPerNode: newValue,
                  },
                })
              }
              else {
                toast.error(`数值必须在 ${MIN_CHARACTERS_PER_NODE} 到 ${MAX_CHARACTERS_PER_NODE} 之间`)
              }
            }}
          />
        </Field>
        <Field orientation="responsive">
          <FieldContent className="self-center">
            <FieldLabel htmlFor="min-words-per-node">
              最小词数
              <HelpTooltip>少于此词数的文本节点将不会被翻译。使用 Intl.Segmenter 进行跨语言准确分词。</HelpTooltip>
            </FieldLabel>
          </FieldContent>
          <Input
            id="min-words-per-node"
            className="w-40 shrink-0"
            type="number"
            min={MIN_WORDS_PER_NODE}
            max={MAX_WORDS_PER_NODE}
            step={1}
            value={minWordsPerNode}
            onChange={(e) => {
              const newValue = Number(e.target.value)
              if (newValue >= MIN_WORDS_PER_NODE && newValue <= MAX_WORDS_PER_NODE) {
                void setTranslateConfig({
                  ...translateConfig,
                  page: {
                    ...translateConfig.page,
                    minWordsPerNode: newValue,
                  },
                })
              }
              else {
                toast.error(`数值必须在 ${MIN_WORDS_PER_NODE} 到 ${MAX_WORDS_PER_NODE} 之间`)
              }
            }}
          />
        </Field>
      </FieldGroup>
    </ConfigCard>
  )
}
