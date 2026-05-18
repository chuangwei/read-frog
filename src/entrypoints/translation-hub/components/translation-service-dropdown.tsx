import { IconSettings } from "@tabler/icons-react"
import { useAtom, useAtomValue } from "jotai"
import { browser } from "#imports"
import ProviderIcon from "@/components/provider-icon"
import { useTheme } from "@/components/providers/theme-provider"
import { Button } from "@/components/ui/base-ui/button"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/base-ui/select"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { filterEnabledProvidersConfig, getLLMProvidersConfig, getNonAPIProvidersConfig, getPureAPIProvidersConfig, getTranslateProvidersConfig } from "@/utils/config/helpers"
import { PROVIDER_ITEMS } from "@/utils/constants/providers"
import { selectedProviderIdsAtom } from "../atoms"

export function TranslationServiceDropdown() {
  const { theme = "light" } = useTheme()
  const [selectedIds, setSelectedIds] = useAtom(selectedProviderIdsAtom)
  const providersConfig = useAtomValue(configFieldsAtomMap.providersConfig)
  const translateProviders = getTranslateProvidersConfig(providersConfig)
  const filteredProvidersConfig = filterEnabledProvidersConfig(translateProviders)

  const handleConfigureAPI = async () => {
    try {
      await browser.tabs.create({
        url: browser.runtime.getURL("/options.html#/api-providers"),
      })
    }
    catch (error) {
      console.error("Error opening configure API:", error)
    }
  }

  const aiProviders = getLLMProvidersConfig(filteredProvidersConfig)
  const nonAPIProviders = getNonAPIProvidersConfig(filteredProvidersConfig)
  const pureAPIProviders = getPureAPIProvidersConfig(filteredProvidersConfig)

  return (
    <div className="flex items-center gap-2">
      <Select
        multiple
        value={selectedIds}
        onValueChange={setSelectedIds}
      >
        <SelectTrigger className="min-w-52">
          <SelectValue placeholder="选择服务">
            {selectedIds.length > 0
              ? (
                  <div className="flex items-center gap-2">
                    <span>翻译服务</span>
                    <span className="text-xs bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">
                      {selectedIds.length}
                    </span>
                  </div>
                )
              : (
                  <span className="text-muted-foreground">选择服务</span>
                )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {aiProviders.length > 0 && (
            <SelectGroup>
              <SelectLabel>AI 翻译</SelectLabel>
              {aiProviders.map(({ id, name, provider }) => (
                <SelectItem key={id} value={id}>
                  <ProviderIcon logo={PROVIDER_ITEMS[provider].logo(theme)} name={name} size="sm" />
                </SelectItem>
              ))}
            </SelectGroup>
          )}
          {(nonAPIProviders.length > 0 || pureAPIProviders.length > 0) && (
            <SelectGroup>
              <SelectLabel>普通翻译</SelectLabel>
              {nonAPIProviders.map(({ id, name, provider }) => (
                <SelectItem key={id} value={id}>
                  <ProviderIcon logo={PROVIDER_ITEMS[provider].logo(theme)} name={name} size="sm" />
                </SelectItem>
              ))}
              {pureAPIProviders.map(({ id, name, provider }) => (
                <SelectItem key={id} value={id}>
                  <ProviderIcon logo={PROVIDER_ITEMS[provider].logo(theme)} name={name} size="sm" />
                </SelectItem>
              ))}
            </SelectGroup>
          )}
        </SelectContent>
      </Select>

      <Button variant="outline" size="icon" onClick={handleConfigureAPI} title="配置 API">
        <IconSettings />
      </Button>
    </div>
  )
}
