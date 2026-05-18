import { deepmerge } from "deepmerge-ts"
import { useAtom } from "jotai"
import { HelpTooltip } from "@/components/help-tooltip"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"

export function AISmartContext() {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)

  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-1.5 text-[13px] font-medium">
        AI 智能上下文
        <HelpTooltip>
          结合网页上下文提升翻译效果。需要配置 LLM 翻译服务商。
        </HelpTooltip>
      </span>
      <Switch
        checked={translateConfig.enableAIContentAware}
        onCheckedChange={checked =>
          setTranslateConfig(deepmerge(translateConfig, { enableAIContentAware: checked }))}
      />
    </div>
  )
}
