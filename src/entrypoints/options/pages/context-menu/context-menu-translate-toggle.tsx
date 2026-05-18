import { useAtom } from "jotai"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function ContextMenuTranslateToggle() {
  const [contextMenu, setContextMenu] = useAtom(
    configFieldsAtomMap.contextMenu,
  )

  return (
    <ConfigCard
      id="context-menu-translate"
      title="启用右键翻译"
      description="在浏览器右键菜单中添加翻译选项，快速翻译页面或所选文本"
    >
      <div className="w-full flex justify-end">
        <Switch
          checked={contextMenu.enabled}
          onCheckedChange={(checked) => {
            void setContextMenu({ ...contextMenu, enabled: checked })
          }}
        />
      </div>
    </ConfigCard>
  )
}
