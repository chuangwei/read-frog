import { PageLayout } from "../../components/page-layout"
import { BatchRequestRecord } from "./charts"

export function StatisticsPage() {
  return (
    <PageLayout
      title="统计"
      innerClassName="flex flex-col p-8 gap-8"
    >
      <BatchRequestRecord />
    </PageLayout>
  )
}
