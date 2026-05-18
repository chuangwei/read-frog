import { useAtom, useAtomValue } from "jotai"
import { useMemo } from "react"
import ProviderSelector from "@/components/llm-providers/provider-selector"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/base-ui/field"
import { Label } from "@/components/ui/base-ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/base-ui/radio-group"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { getEnabledLLMProvidersConfig, resolveLanguageDetectionConfigForModeChange } from "@/utils/config/helpers"
import { ConfigCard } from "../../components/config-card"

export default function LanguageDetectionConfig() {
  const [languageDetection, setLanguageDetection] = useAtom(configFieldsAtomMap.languageDetection)
  const providersConfig = useAtomValue(configFieldsAtomMap.providersConfig)

  const enabledLLMProviders = useMemo(
    () => getEnabledLLMProvidersConfig(providersConfig),
    [providersConfig],
  )

  const hasLLMProviders = enabledLLMProviders.length > 0
  const isLLMMode = languageDetection.mode === "llm"

  const statusIndicator = useMemo(() => {
    if (!hasLLMProviders) {
      return { color: "bg-orange-400", text: "请先配置 LLM 提供商" }
    }
    if (!isLLMMode) {
      return { color: "bg-blue-400", text: "建议启用 LLM" }
    }
    return { color: "bg-green-500", text: "LLM 检测已启用" }
  }, [hasLLMProviders, isLLMMode])

  return (
    <ConfigCard
      id="language-detection"
      title="语言检测"
      description={(
        <>
          影响自动翻译语言检测、跳过语言检测和朗读语音选择的准确性。
          <div className="flex items-center gap-1.5 mt-2">
            <div className={`size-2 rounded-full ${statusIndicator.color}`} />
            <span className="text-xs">{statusIndicator.text}</span>
          </div>
        </>
      )}
    >
      <FieldGroup>
        <RadioGroup
          value={languageDetection.mode}
          onValueChange={(value: string) => {
            if (value !== "basic" && value !== "llm")
              return

            const nextConfig = resolveLanguageDetectionConfigForModeChange(
              languageDetection,
              value,
              providersConfig,
            )

            if (!nextConfig)
              return

            void setLanguageDetection(nextConfig)
          }}
          className="flex flex-row gap-4"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="basic" id="lang-detection-basic" />
            <Label htmlFor="lang-detection-basic">基础</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="llm" id="lang-detection-llm" disabled={!hasLLMProviders} />
            <Label htmlFor="lang-detection-llm">LLM</Label>
          </div>
        </RadioGroup>

        {isLLMMode && (
          <Field>
            <FieldLabel nativeLabel={false} render={<div />}>
              检测提供商
            </FieldLabel>
            <ProviderSelector
              providers={enabledLLMProviders}
              value={languageDetection.providerId ?? ""}
              onChange={providerId => void setLanguageDetection({ providerId })}
              placeholder="选择提供商"
              className="w-full"
            />
          </Field>
        )}
      </FieldGroup>
    </ConfigCard>
  )
}
