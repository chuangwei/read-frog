import { deepmerge } from "deepmerge-ts"
import { useAtom } from "jotai"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldLabel } from "@/components/ui/base-ui/field"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"

export function CustomTranslationStyleSwitch() {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  const { translationNodeStyle } = translateConfig

  return (
    <Field orientation="horizontal">
      <FieldContent className="self-center">
        <FieldLabel htmlFor="custom-style-toggle">
          使用自定义 CSS 样式
          <HelpTooltip>支持任意 CSS，包括修改字体、动画、多语言差异化样式</HelpTooltip>
        </FieldLabel>
      </FieldContent>
      <Switch
        id="custom-style-toggle"
        checked={translationNodeStyle.isCustom}
        onCheckedChange={(isCustom) => {
          void setTranslateConfig(
            deepmerge(translateConfig, {
              translationNodeStyle: { isCustom },
            }),
          )
        }}
      />
    </Field>
  )
}
