import type { APIProviderConfig } from "@/types/config/provider"
import { useStore } from "@tanstack/react-form"
import { HelpTooltip } from "@/components/help-tooltip"
import { isLLMProviderConfig } from "@/types/config/provider"
import { withForm } from "./form"

export const TemperatureField = withForm({
  ...{ defaultValues: {} as APIProviderConfig },
  render: function Render({ form }) {
    const providerConfig = useStore(form.store, state => state.values)
    const isLLMProvider = isLLMProviderConfig(providerConfig)

    if (!isLLMProvider) {
      return null
    }

    return (
      <form.AppField name="temperature">
        {field => (
          <field.InputFieldAutoSave
            formForSubmit={form}
            label={(
              <div className="flex items-center gap-1.5">
                <span>温度</span>
                <HelpTooltip>控制响应的随机性。较低的值（0）更确定性，较高的值更具创造性。范围因提供商而异。留空则使用提供商默认值。</HelpTooltip>
              </div>
            )}
            type="number"
            min={0}
            step={0.01}
          />
        )}
      </form.AppField>
    )
  },
})
