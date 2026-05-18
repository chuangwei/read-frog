import { useAtom, useAtomValue } from "jotai"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/base-ui/select"
import { isLLMProvider } from "@/types/config/provider"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { DEFAULT_TRANSLATE_PROMPT_ID } from "@/utils/constants/prompt"
import { selectedProvidersAtom } from "../atoms"

export function PromptSelector() {
  const selectedProviders = useAtomValue(selectedProvidersAtom)
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)

  // Only show when at least one LLM provider is selected
  const hasLLMProvider = selectedProviders.some(p => isLLMProvider(p.provider))
  if (!hasLLMProvider)
    return null

  const { patterns = [], promptId } = translateConfig.customPromptsConfig

  return (
    <Select
      value={promptId ?? DEFAULT_TRANSLATE_PROMPT_ID}
      onValueChange={(value) => {
        void setTranslateConfig({
          customPromptsConfig: {
            ...translateConfig.customPromptsConfig,
            promptId: value === DEFAULT_TRANSLATE_PROMPT_ID ? null : value,
          },
        })
      }}
    >
      <SelectTrigger className="w-36">
        <SelectValue placeholder="AI 翻译风格">
          <span className="truncate">
            {promptId
              ? patterns.find(p => p.id === promptId)?.name ?? "通用"
              : "通用"}
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value={DEFAULT_TRANSLATE_PROMPT_ID}>
            通用
          </SelectItem>
          {patterns.map(prompt => (
            <SelectItem key={prompt.id} value={prompt.id}>
              {prompt.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
