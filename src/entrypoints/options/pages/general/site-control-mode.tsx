import { useAtom } from "jotai"
import { Label } from "@/components/ui/base-ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/base-ui/radio-group"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"
import { PatternsTable } from "../../components/patterns-table"

export default function SiteControlMode() {
  const [siteControl, setSiteControl] = useAtom(configFieldsAtomMap.siteControl)

  const patternsKey = siteControl.mode === "blacklist"
    ? "blacklistPatterns" as const
    : "whitelistPatterns" as const
  const patterns = siteControl[patternsKey] ?? []

  const addPattern = async (pattern: string) => {
    const cleanedPattern = pattern.trim()
    if (!cleanedPattern || patterns.includes(cleanedPattern))
      return

    await setSiteControl({
      ...siteControl,
      [patternsKey]: [...patterns, cleanedPattern],
    })
  }

  const removePattern = async (pattern: string) => {
    await setSiteControl({
      ...siteControl,
      [patternsKey]: patterns.filter(p => p !== pattern),
    })
  }

  return (
    <ConfigCard
      id="site-control-mode"
      title="扩展激活模式"
      description="使用黑名单模式可以在特定网站上禁用扩展，或使用白名单模式限制扩展仅在特定网站上运行。"
    >
      <RadioGroup
        value={siteControl.mode}
        onValueChange={async (value) => {
          await setSiteControl({
            ...siteControl,
            mode: value,
          })
        }}
        className="flex flex-col gap-2"
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="blacklist" id="mode-blacklist" />
          <Label htmlFor="mode-blacklist" className="cursor-pointer">
            仅在列出的站点禁止
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value="whitelist" id="mode-whitelist" />
          <Label htmlFor="mode-whitelist" className="cursor-pointer">
            仅在列出的站点运行
          </Label>
        </div>
      </RadioGroup>
      <PatternsTable
        patterns={patterns}
        onAddPattern={addPattern}
        onRemovePattern={removePattern}
        placeholderText="输入 URL 模式（例如 example.com）"
        tableHeaderText="URL 模式"
        className="mt-6"
      />
    </ConfigCard>
  )
}
