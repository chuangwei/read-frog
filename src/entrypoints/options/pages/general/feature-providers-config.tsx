import type { ProviderConfig } from "@/types/config/provider"
import type { FeatureKey } from "@/utils/constants/feature-providers"
import { useAtomValue, useSetAtom } from "jotai"
import { useMemo } from "react"
import ProviderSelector from "@/components/llm-providers/provider-selector"
import { Field, FieldLabel } from "@/components/ui/base-ui/field"
import { isAPIProviderConfig, isLLMProviderConfig, isPureAPIProvider } from "@/types/config/provider"
import { configAtom, configFieldsAtomMap, writeConfigAtom } from "@/utils/atoms/config"
import { featureProviderConfigAtom } from "@/utils/atoms/provider"
import { getChineseText } from "@/utils/chinese-text"
import { filterEnabledProvidersConfig, getProviderConfigById } from "@/utils/config/helpers"
import { buildFeatureProviderPatch, FEATURE_PROVIDER_DEFS, getFeatureLabelKey } from "@/utils/constants/feature-providers"
import { ConfigCard } from "../../components/config-card"
import { SetApiKeyWarning } from "../../components/set-api-key-warning"

/** Pure API providers (e.g. DeepLX) don't require an API key */
function needsApiKeyWarning(providerConfig: ProviderConfig | null): boolean {
  return !!providerConfig
    && isAPIProviderConfig(providerConfig)
    && !isPureAPIProvider(providerConfig.provider)
    && !providerConfig.apiKey
}

function FeatureProviderField({ featureKey }: {
  featureKey: FeatureKey
}) {
  const config = useAtomValue(configAtom)
  const setConfig = useSetAtom(writeConfigAtom)
  const providersConfig = useAtomValue(configFieldsAtomMap.providersConfig)
  const def = FEATURE_PROVIDER_DEFS[featureKey]
  const providerId = def.getProviderId(config)
  const providerConfig = useAtomValue(featureProviderConfigAtom(featureKey))

  const providers = useMemo(() =>
    filterEnabledProvidersConfig(providersConfig)
      .filter(p => def.isProvider(p.provider)),
  [providersConfig, def])

  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div className="flex flex-wrap" />}>
        {getChineseText(getFeatureLabelKey(featureKey))}
        {needsApiKeyWarning(providerConfig) && <SetApiKeyWarning />}
      </FieldLabel>
      <ProviderSelector
        providers={providers}
        value={providerId}
        onChange={id => void setConfig(buildFeatureProviderPatch({ [featureKey]: id }))}
        className="w-full"
      />
    </Field>
  )
}

function CustomActionProviderFields() {
  const config = useAtomValue(configAtom)
  const setConfig = useSetAtom(writeConfigAtom)
  const providersConfig = useAtomValue(configFieldsAtomMap.providersConfig)

  const llmProviders = useMemo(
    () => filterEnabledProvidersConfig(providersConfig).filter(isLLMProviderConfig),
    [providersConfig],
  )

  const customActions = config.selectionToolbar.customActions

  if (customActions.length === 0) {
    return null
  }

  return (
    <>
      <p className="text-sm font-medium text-muted-foreground">
        自定义 AI 指令
      </p>
      {customActions.map((action) => {
        const currentProviderConfig = getProviderConfigById(providersConfig, action.providerId) ?? null
        return (
          <Field key={action.id}>
            <FieldLabel nativeLabel={false} render={<div />}>
              {action.name}
              {needsApiKeyWarning(currentProviderConfig) && <SetApiKeyWarning />}
            </FieldLabel>
            <ProviderSelector
              providers={llmProviders}
              value={action.providerId}
              onChange={(id) => {
                const updatedCustomActions = config.selectionToolbar.customActions.map(item =>
                  item.id === action.id
                    ? { ...item, providerId: id }
                    : item,
                )

                void setConfig({
                  selectionToolbar: {
                    ...config.selectionToolbar,
                    customActions: updatedCustomActions,
                  },
                })
              }}
              className="w-full"
              placeholder="选择提供商"
            />
          </Field>
        )
      })}
    </>
  )
}

export default function FeatureProvidersConfig() {
  return (
    <ConfigCard
      id="feature-providers"
      title="功能提供商"
      description="为每个功能选择使用的提供商"
    >
      <div className="space-y-4">
        <FeatureProviderField
          featureKey="translate"
        />
        <FeatureProviderField featureKey="videoSubtitles" />
        <FeatureProviderField featureKey="selectionToolbar.translate" />
        <FeatureProviderField featureKey="inputTranslation" />
        <CustomActionProviderFields />
      </div>
    </ConfigCard>
  )
}
