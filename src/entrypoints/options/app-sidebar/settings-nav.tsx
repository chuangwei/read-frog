import { Icon } from "@iconify/react"
import { Link, useLocation } from "react-router"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/base-ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/base-ui/sidebar"

const OVERLAY_TOOLS_PATHS = ["/floating-button", "/selection-toolbar", "/context-menu"] as const

export function SettingsNav() {
  const { pathname } = useLocation()
  const isOverlayToolsActive = OVERLAY_TOOLS_PATHS.includes(pathname)
  const isFirefox = import.meta.env.BROWSER === "firefox"

  return (
    <SidebarGroup>
      <SidebarGroupLabel>设置</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/" />} isActive={pathname === "/"}>
              <Icon icon="tabler:adjustments-horizontal" />
              <span>通用</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/api-providers" />} isActive={pathname === "/api-providers"}>
              <Icon icon="tabler:api" />
              <span>API 提供商</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/custom-actions" />} isActive={pathname === "/custom-actions"}>
              <Icon icon="tabler:sparkles" />
              <span>自定义 AI 指令</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/translation" />} isActive={pathname === "/translation"}>
              <Icon icon="ri:translate" />
              <span>翻译</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/video-subtitles" />} isActive={pathname === "/video-subtitles"}>
              <Icon icon="tabler:subtitles" />
              <span>视频字幕</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/input-translation" />} isActive={pathname === "/input-translation"}>
              <Icon icon="tabler:keyboard" />
              <span>输入翻译</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <Collapsible defaultOpen={isOverlayToolsActive} className="group/collapsible">
            <SidebarMenuItem>
              <CollapsibleTrigger render={<SidebarMenuButton isActive={isOverlayToolsActive} />}>
                <Icon icon="tabler:layers-intersect" />
                <span>悬浮工具</span>
                <Icon
                  icon="tabler:chevron-right"
                  className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton render={<Link to="/floating-button" />} isActive={pathname === "/floating-button"}>
                      <span>悬浮按钮</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton render={<Link to="/selection-toolbar" />} isActive={pathname === "/selection-toolbar"}>
                      <span>选择工具栏</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton render={<Link to="/context-menu" />} isActive={pathname === "/context-menu"}>
                      <span>右键菜单</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>

          {!isFirefox && (
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link to="/tts" />} isActive={pathname === "/tts"}>
                <Icon icon="tabler:speakerphone" />
                <span>文本转语音</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/statistics" />} isActive={pathname === "/statistics"}>
              <Icon icon="tabler:chart-dots" />
              <span>统计</span>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuButton render={<Link to="/config" />} isActive={pathname === "/config"}>
              <Icon icon="tabler:settings" />
              <span>配置</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}
