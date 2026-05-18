import contextMenuDemoImage from "@/assets/demo/context-menu.png"
import { GradientBackground } from "@/components/gradient-background"
import { PageLayout } from "../../components/page-layout"
import { ContextMenuTranslateToggle } from "./context-menu-translate-toggle"

export function ContextMenuPage() {
  return (
    <PageLayout title="右键菜单">
      <GradientBackground>
        <img
          src={contextMenuDemoImage}
          alt="选择工具栏演示"
          className="w-100 h-auto"
        />
      </GradientBackground>
      <div className="*:border-b [&>*:last-child]:border-b-0">
        <ContextMenuTranslateToggle />
      </div>
    </PageLayout>
  )
}
