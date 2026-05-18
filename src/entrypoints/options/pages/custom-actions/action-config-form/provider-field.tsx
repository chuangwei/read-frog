import type { SelectionToolbarCustomAction } from "@/types/config/selection-toolbar"
import { useAtomValue } from "jotai"
import { useMemo } from "react"
import ProviderSelector from "@/components/llm-providers/provider-selector"
import { Field, FieldLabel } from "@/components/ui/base-ui/field"
import { isLLMProviderConfig } from "@/types/config/provider"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { filterEnabledProvidersConfig } from "@/utils/config/helpers"
import { withForm } from "./form"

export const ProviderField = withForm({
  ...{ defaultValues: {} as SelectionToolbarCustomAction },
  render: function Render({ form }) {
    const providersConfig = useAtomValue(configFieldsAtomMap.providersConfig)

    const llmProviders = useMemo(
      () => filterEnabledProvidersConfig(providersConfig).filter(isLLMProviderConfig),
      [providersConfig],
    )
    const llmProviderIds = useMemo(
      () => llmProviders.map(p => p.id),
      [llmProviders],
    )

    return (
      <form.AppField
        name="providerId"
        validators={{
          onChange: ({ value }) => {
            if (!llmProviderIds.includes(value)) {
              return "请选择一个已启用的 LLM 提供商"
            }
            return undefined
          },
        }}
      >
        {field => (
          <Field>
            <FieldLabel nativeLabel={false} render={<div />}>
              提供商（需支持结构化输出）
            </FieldLabel>
            <ProviderSelector
              providers={llmProviders}
              value={field.state.value}
              onChange={(id) => {
                field.handleChange(id)
                void form.handleSubmit()
              }}
              placeholder="选择提供商"
            />
            {field.state.meta.errors.length > 0 && (
              <span className="text-sm font-normal text-destructive">
                {field.state.meta.errors.join(", ")}
              </span>
            )}
          </Field>
        )}
      </form.AppField>
    )
  },
})
