import { PageLayout } from "../../components/page-layout"
import { ProvidersConfig } from "./providers-config"

export function ApiProvidersPage() {
  return (
    <PageLayout
      title="API 提供商"
      innerClassName="[&>*]:border-b [&>*:last-child]:border-b-0"
    >
      <ProvidersConfig />
    </PageLayout>
  )
}
