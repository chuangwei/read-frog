import { useAtom } from "jotai"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function BetaExperienceConfig() {
  const [betaExperienceConfig, setBetaExperienceConfig] = useAtom(configFieldsAtomMap.betaExperience)

  return (
    <ConfigCard
      id="beta-experience"
      title="Beta 体验"
      description="启用实验性功能和早期访问新功能。这些功能可能不稳定或不完整。"
    >
      <div className="w-full flex justify-end">
        <Switch
          checked={betaExperienceConfig.enabled}
          onCheckedChange={(checked) => {
            void setBetaExperienceConfig({
              enabled: checked,
            })
          }}
        />
      </div>
    </ConfigCard>
  )
}
