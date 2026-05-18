import type { TranslationNodeStylePreset } from "@/types/config/translate"
import { deepmerge } from "deepmerge-ts"
import { useAtom } from "jotai"
import { Activity } from "react"
import { Field, FieldLabel } from "@/components/ui/base-ui/field"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/base-ui/select"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { getChineseText } from "@/utils/chinese-text"
import { TRANSLATION_NODE_STYLE } from "@/utils/constants/translation-node-style"

export function PresetStyleSelector() {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  const { translationNodeStyle } = translateConfig

  return (
    <Activity mode={!translationNodeStyle.isCustom ? "visible" : "hidden"}>
      <Field>
        <FieldLabel htmlFor="preset-style-selector">
          预设样式
        </FieldLabel>
        <Select
          value={translationNodeStyle.preset}
          onValueChange={(preset: TranslationNodeStylePreset | null) => {
            if (!preset)
              return
            void setTranslateConfig(
              deepmerge(translateConfig, {
                translationNodeStyle: { preset },
              }),
            )
          }}
        >
          <SelectTrigger id="preset-style-selector" className="w-40">
            <SelectValue>
              {getChineseText(`options.translation.translationStyle.style.${translationNodeStyle.preset}`)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {TRANSLATION_NODE_STYLE.map(nodeStyle => (
                <SelectItem key={nodeStyle} value={nodeStyle}>
                  {getChineseText(`options.translation.translationStyle.style.${nodeStyle}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </Activity>
  )
}
