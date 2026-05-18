import floatingButtonDemoImage from "@/assets/demo/floating-button.png"
import { GradientBackground } from "@/components/gradient-background"
import { PageLayout } from "../../components/page-layout"
import { FloatingButtonClickAction } from "./floating-button-click-action"
import { FloatingButtonDisabledSites } from "./floating-button-disabled-sites"
import { FloatingButtonGlobalToggle } from "./floating-button-global-toggle"
import { FloatingButtonSide } from "./floating-button-side"

export function FloatingButtonPage() {
  return (
    <PageLayout title="悬浮按钮">
      <GradientBackground>
        <img
          src={floatingButtonDemoImage}
          alt="悬浮按钮演示"
          className="w-100 h-auto"
        />
      </GradientBackground>
      <div className="*:border-b [&>*:last-child]:border-b-0">
        <FloatingButtonGlobalToggle />
        <FloatingButtonSide />
        <FloatingButtonClickAction />
        <FloatingButtonDisabledSites />
      </div>
    </PageLayout>
  )
}
