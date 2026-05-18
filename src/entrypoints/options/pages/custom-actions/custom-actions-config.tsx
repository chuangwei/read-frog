import { Badge } from "@/components/ui/base-ui/badge"
import { ConfigCard } from "../../components/config-card"
import { EntityEditorLayout } from "../../components/entity-editor-layout"
import { CustomActionConfigForm } from "./action-config-form"
import { CustomActionCardList } from "./components/action-card-list"

export function CustomActionsConfig() {
  return (
    <ConfigCard
      id="custom-actions"
      title={(
        <span className="inline-flex items-center gap-2">
          自定义 AI 指令
          <Badge variant="secondary" className="text-xs font-medium">Public Beta</Badge>
        </span>
      )}
      description="为划词添加你自己的结构化 AI 操作"
      className="lg:flex-col"
    >
      <EntityEditorLayout list={<CustomActionCardList />} editor={<CustomActionConfigForm />} />
    </ConfigCard>
  )
}
