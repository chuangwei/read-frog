import { RiTranslate } from "@remixicon/react"
import { IconVolume } from "@tabler/icons-react"
import { useAtom } from "jotai"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function SelectionToolbarFeatureToggles() {
  const isFirefox = import.meta.env.BROWSER === "firefox"
  const [selectionToolbar, setSelectionToolbar] = useAtom(
    configFieldsAtomMap.selectionToolbar,
  )

  const { features } = selectionToolbar

  const setFeatureEnabled = (
    key: "translate" | "speak",
    enabled: boolean,
  ) => {
    void setSelectionToolbar({
      ...selectionToolbar,
      features: {
        ...features,
        [key]: { ...features[key], enabled },
      },
    })
  }

  return (
    <ConfigCard
      id="selection-toolbar-feature-toggles"
      title="功能开关"
      description="选择在选择工具栏中显示哪些内置功能"
    >
      <div className="w-full flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm">
            <RiTranslate className="size-4 text-muted-foreground" />
            翻译
          </span>
          <Switch
            checked={features.translate.enabled}
            onCheckedChange={checked => setFeatureEnabled("translate", checked)}
          />
        </div>
        {!isFirefox && (
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm">
              <IconVolume className="size-4 text-muted-foreground" />
              朗读
            </span>
            <Switch
              checked={features.speak.enabled}
              onCheckedChange={checked => setFeatureEnabled("speak", checked)}
            />
          </div>
        )}
      </div>
    </ConfigCard>
  )
}
