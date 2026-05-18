import { deepmerge } from "deepmerge-ts"
import { useAtom } from "jotai"
import { Field, FieldContent, FieldLabel } from "@/components/ui/base-ui/field"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/base-ui/select"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { getChineseText } from "@/utils/chinese-text"
import { HOTKEY_ICONS, HOTKEYS } from "@/utils/constants/hotkeys"
import { ConfigCard } from "../../components/config-card"

export function NodeTranslationHotkey() {
  const [translateConfig, setTranslateConfig] = useAtom(
    configFieldsAtomMap.translate,
  )

  return (
    <ConfigCard
      id="node-translation-hotkey"
      title="悬停或长按翻译快捷键"
      description="自定义悬停翻译的修饰键，或使用鼠标长按翻译段落"
    >
      <div className="flex flex-col gap-4">
        <Field orientation="horizontal">
          <FieldContent className="self-center">
            <FieldLabel htmlFor="node-translation-hotkey-toggle">
              启用
            </FieldLabel>
          </FieldContent>
          <Switch
            id="node-translation-hotkey-toggle"
            checked={translateConfig.node.enabled}
            onCheckedChange={(checked) => {
              void setTranslateConfig(
                deepmerge(translateConfig, { node: { enabled: checked } }),
              )
            }}
          />
        </Field>
        <Select
          value={translateConfig.node.hotkey}
          onValueChange={(value: typeof HOTKEYS[number] | null) => {
            if (!value)
              return
            void setTranslateConfig(
              deepmerge(translateConfig, { node: { hotkey: value } }),
            )
          }}
          disabled={!translateConfig.node.enabled}
        >
          <SelectTrigger className={`w-full ${!translateConfig.node.enabled ? "opacity-50 pointer-events-none" : ""}`}>
            <SelectValue render={<span />}>
              {HOTKEY_ICONS[translateConfig.node.hotkey]}
              {" "}
              {getChineseText(`hotkey.${translateConfig.node.hotkey}`)}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {HOTKEYS.map(item => (
                <SelectItem key={item} value={item}>
                  {HOTKEY_ICONS[item]}
                  {" "}
                  {getChineseText(`hotkey.${item}`)}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </ConfigCard>
  )
}
