import { useAtom } from "jotai"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function SelectionToolbarGlobalToggle() {
  const [selectionToolbar, setSelectionToolbar] = useAtom(
    configFieldsAtomMap.selectionToolbar,
  )

  return (
    <ConfigCard
      id="selection-toolbar-toggle"
      title="启用选择工具栏"
      description="在网页上选择文本时显示工具栏，快速翻译、朗读和使用 AI 指令"
    >
      <div className="w-full flex justify-end">
        <Switch
          checked={selectionToolbar.enabled}
          onCheckedChange={(checked) => {
            void setSelectionToolbar({ ...selectionToolbar, enabled: checked })
          }}
        />
      </div>
    </ConfigCard>
  )
}
