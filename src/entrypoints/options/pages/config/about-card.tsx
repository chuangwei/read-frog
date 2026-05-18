import { useAtom } from "jotai"
import { HelpTooltip } from "@/components/help-tooltip"
import { Switch } from "@/components/ui/base-ui/switch"
import { analyticsEnabledAtom } from "@/utils/atoms/analytics"
import { ConfigCard } from "../../components/config-card"

export function AboutCard() {
  const [analyticsEnabled, setAnalyticsEnabled] = useAtom(analyticsEnabledAtom)

  return (
    <ConfigCard
      id="about"
      title="关于"
      description="Read Frog 出生于 2025 年 4 月"
    >
      <div className="space-y-2">
        <p className="max-w-xl text-sm text-muted-foreground">
          Read Frog 致力于在 AI 时代扩大高质量教育机会的平等可及性，通过更低成本地提供尽可能接近真人教师的学习体验，覆盖语言学习、医学以及其他知识密集型领域。
        </p>

        <div className="flex w-full items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">
              帮助改进用户体验
            </span>
            <HelpTooltip contentClassName="max-w-80">
              开启后，Read Frog 会发送匿名的产品使用信号，用于验证功能是否稳定、优化性能与交互细节，并帮助我们决定接下来优先投入的方向。
            </HelpTooltip>
          </div>
          <Switch
            checked={analyticsEnabled}
            onCheckedChange={(checked) => {
              void setAnalyticsEnabled(checked)
            }}
          />
        </div>
      </div>
    </ConfigCard>
  )
}
