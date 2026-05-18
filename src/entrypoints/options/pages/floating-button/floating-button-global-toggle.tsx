import { useAtom } from "jotai"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function FloatingButtonGlobalToggle() {
  const [floatingButton, setFloatingButton] = useAtom(
    configFieldsAtomMap.floatingButton,
  )

  return (
    <ConfigCard
      id="floating-button-toggle"
      title="启用悬浮按钮"
      description="在网页上显示悬浮按钮，快速访问陪读蛙功能"
    >
      <div className="w-full flex justify-end">
        <Switch
          checked={floatingButton.enabled}
          onCheckedChange={(checked) => {
            void setFloatingButton({ ...floatingButton, enabled: checked })
          }}
        />
      </div>
    </ConfigCard>
  )
}
