import selectionToolbarDemoImage from "@/assets/demo/selection-toolbar.png"
import { GradientBackground } from "@/components/gradient-background"
import { PageLayout } from "../../components/page-layout"
import { SelectionToolbarDisabledSites } from "./selection-toolbar-disabled-sites"
import { SelectionToolbarFeatureToggles } from "./selection-toolbar-feature-toggles"
import { SelectionToolbarGlobalToggle } from "./selection-toolbar-global-toggle"
import { SelectionToolbarOpacity } from "./selection-toolbar-opacity"

export function SelectionToolbarPage() {
  return (
    <PageLayout title="选择工具栏">
      <GradientBackground>
        <img
          src={selectionToolbarDemoImage}
          alt="选择工具栏演示"
          className="w-100 h-auto"
        />
      </GradientBackground>
      <div className="*:border-b [&>*:last-child]:border-b-0">
        <SelectionToolbarGlobalToggle />
        <SelectionToolbarOpacity />
        <SelectionToolbarFeatureToggles />
        <SelectionToolbarDisabledSites />
      </div>
    </PageLayout>
  )
}
