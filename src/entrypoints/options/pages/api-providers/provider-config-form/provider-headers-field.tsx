import type { APIProviderConfig } from "@/types/config/provider"
import { useStore } from "@tanstack/react-form"
import { useCallback } from "react"
import { HelpTooltip } from "@/components/help-tooltip"
import { isLLMProviderConfig } from "@/types/config/provider"
import { getDefaultProviderHeaders } from "@/utils/providers/headers"
import { AutosavedJsonCodeEditorField } from "./components/autosaved-json-code-editor-field"
import { withForm } from "./form"

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function parseHeadersJson(input: string): { valid: true, value: Record<string, unknown> | undefined } | { valid: false, error: string } {
  if (!input.trim()) {
    return { valid: true, value: undefined }
  }

  try {
    const parsed = JSON.parse(input)
    if (!isPlainObject(parsed)) {
      return { valid: false, error: "JSON 格式无效" }
    }

    if (Object.values(parsed).some(value => typeof value !== "string")) {
      return { valid: false, error: "JSON 格式无效" }
    }

    return { valid: true, value: parsed }
  }
  catch {
    return { valid: false, error: "JSON 格式无效" }
  }
}

function toJson(headers: APIProviderConfig["headers"]) {
  return headers ? JSON.stringify(headers, null, 2) : ""
}

const EXAMPLE_HEADERS_PLACEHOLDER = {
  "X-Custom-Header": "value",
}

export const ProviderHeadersField = withForm({
  ...{ defaultValues: {} as APIProviderConfig },
  render: function Render({ form }) {
    const providerConfig = useStore(form.store, state => state.values)
    const isLLMProvider = isLLMProviderConfig(providerConfig)

    const handleHeadersCommit = useCallback((value: Record<string, unknown> | undefined) => {
      form.setFieldValue("headers", value)
    }, [form])

    const handleSubmit = useCallback(() => form.handleSubmit(), [form])

    if (!isLLMProvider) {
      return null
    }

    const defaultHeaders = getDefaultProviderHeaders(providerConfig.provider)
    const placeholderText = JSON.stringify(defaultHeaders ?? EXAMPLE_HEADERS_PLACEHOLDER, null, 2)

    return (
      <AutosavedJsonCodeEditorField
        value={providerConfig.headers}
        resetKey={providerConfig.id}
        syncSignal={providerConfig.headers}
        parse={parseHeadersJson}
        serialize={toJson}
        onCommit={handleHeadersCommit}
        onSubmit={handleSubmit}
        editorAriaLabel="provider-headers-editor"
        placeholder={placeholderText}
        label={(
          <div className="flex items-center gap-1.5">
            <span>请求头</span>
            <HelpTooltip>{"创建 AI 提供商客户端时发送的自定义 HTTP 请求头。留空则使用提供商默认值；填写 {} 可禁用默认值。"}</HelpTooltip>
          </div>
        )}
      />
    )
  },
})
