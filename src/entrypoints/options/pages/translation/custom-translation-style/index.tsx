import { FieldGroup } from "@/components/ui/base-ui/field"
import { ConfigCard } from "@/entrypoints/options/components/config-card"
import { CSSEditor } from "./css-editor"
import { CustomTranslationStyleSwitch } from "./custom-translation-style-switch"
import { PresetStyleSelector } from "./preset-style-selector"
import { StylePreview } from "./style-preview"

export function CustomTranslationStyle() {
  return (
    <ConfigCard id="custom-translation-style" title="翻译显示样式" description="设置任何你想要的样式以区分翻译结果和原文">
      <FieldGroup>
        <CustomTranslationStyleSwitch />
        <PresetStyleSelector />
        <CSSEditor />
        <StylePreview />
      </FieldGroup>
    </ConfigCard>
  )
}
