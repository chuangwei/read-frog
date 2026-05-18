import { PageLayout } from "../../components/page-layout"
import { CustomActionsConfig } from "./custom-actions-config"

export function CustomActionsPage() {
  return (
    <PageLayout title="自定义 AI 指令">
      <div className="*:border-b [&>*:last-child]:border-b-0">
        <CustomActionsConfig />
      </div>
    </PageLayout>
  )
}
