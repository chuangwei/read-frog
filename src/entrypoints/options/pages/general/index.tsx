import { PageLayout } from "../../components/page-layout"
import AppearanceSettings from "./appearance-settings"
import FeatureProvidersConfig from "./feature-providers-config"
import LanguageDetectionConfig from "./language-detection-config"
import SiteControlMode from "./site-control-mode"

export function GeneralPage() {
  return (
    <PageLayout title="通用" innerClassName="*:border-b [&>*:last-child]:border-b-0">
      <FeatureProvidersConfig />
      <LanguageDetectionConfig />
      <SiteControlMode />
      <AppearanceSettings />
    </PageLayout>
  )
}
