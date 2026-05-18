import { useAtom } from "jotai"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function InputTranslationToggle() {
  const [inputTranslation, setInputTranslation] = useAtom(
    configFieldsAtomMap.inputTranslation,
  )

  return (
    <ConfigCard
      id="input-translation-toggle"
      title="启用三连空格翻译"
      description="在任意输入框中快速按3次空格键即可翻译其内容"
    >
      <div className="w-full flex justify-end">
        <Switch
          checked={inputTranslation.enabled}
          onCheckedChange={(checked) => {
            void setInputTranslation({ ...inputTranslation, enabled: checked })
          }}
        />
      </div>
    </ConfigCard>
  )
}
