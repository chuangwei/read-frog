import { useAtom } from "jotai"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"
import { PatternsTable } from "../../components/patterns-table"

export function FloatingButtonDisabledSites() {
  const [floatingButtonConfig, setFloatingButtonConfig] = useAtom(configFieldsAtomMap.floatingButton)
  const { disabledFloatingButtonPatterns = [] } = floatingButtonConfig

  const addPattern = (pattern: string) => {
    const cleanedPattern = pattern.trim()
    if (!cleanedPattern || disabledFloatingButtonPatterns.includes(cleanedPattern))
      return

    void setFloatingButtonConfig({
      ...floatingButtonConfig,
      disabledFloatingButtonPatterns: [...disabledFloatingButtonPatterns, cleanedPattern],
    })
  }

  const removePattern = (pattern: string) => {
    void setFloatingButtonConfig({
      ...floatingButtonConfig,
      disabledFloatingButtonPatterns: disabledFloatingButtonPatterns.filter(p => p !== pattern),
    })
  }

  return (
    <ConfigCard
      id="floating-button-disabled-sites"
      title="悬浮按钮禁用网站"
      description="配置需要禁用悬浮按钮的网站"
    >
      <PatternsTable
        patterns={disabledFloatingButtonPatterns}
        onAddPattern={addPattern}
        onRemovePattern={removePattern}
        placeholderText="输入网址模式"
        tableHeaderText="网址模式"
      />
    </ConfigCard>
  )
}
