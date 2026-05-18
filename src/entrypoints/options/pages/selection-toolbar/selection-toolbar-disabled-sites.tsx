import { useAtom } from "jotai"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"
import { PatternsTable } from "../../components/patterns-table"

export function SelectionToolbarDisabledSites() {
  const [selectionToolbarConfig, setSelectionToolbarConfig] = useAtom(configFieldsAtomMap.selectionToolbar)
  const { disabledSelectionToolbarPatterns = [] } = selectionToolbarConfig

  const addPattern = (pattern: string) => {
    const cleanedPattern = pattern.trim()
    if (!cleanedPattern || disabledSelectionToolbarPatterns.includes(cleanedPattern))
      return

    void setSelectionToolbarConfig({
      ...selectionToolbarConfig,
      disabledSelectionToolbarPatterns: [...disabledSelectionToolbarPatterns, cleanedPattern],
    })
  }

  const removePattern = (pattern: string) => {
    void setSelectionToolbarConfig({
      ...selectionToolbarConfig,
      disabledSelectionToolbarPatterns: disabledSelectionToolbarPatterns.filter((p: string) => p !== pattern),
    })
  }

  return (
    <ConfigCard
      id="selection-toolbar-disabled-sites"
      title="选择工具栏禁用网站"
      description="配置需要禁用选择工具栏的网站"
    >
      <PatternsTable
        patterns={disabledSelectionToolbarPatterns}
        onAddPattern={addPattern}
        onRemovePattern={removePattern}
        placeholderText="输入网址模式"
        tableHeaderText="网址模式"
      />
    </ConfigCard>
  )
}
