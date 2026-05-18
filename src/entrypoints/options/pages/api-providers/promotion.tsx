import { useAtom, useSetAtom } from "jotai"
import { Button } from "@/components/ui/base-ui/button"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { cn } from "@/utils/styles/utils"
import { selectedProviderIdAtom } from "./atoms"
import { addProvider } from "./utils"

export default function Promotion({ className }: { className?: string }) {
  const [providersConfig, setProvidersConfig] = useAtom(configFieldsAtomMap.providersConfig)
  const setSelectedProviderId = useSetAtom(selectedProviderIdAtom)

  const handleAddAI302Provider = async () => {
    await addProvider("ai302", providersConfig, setProvidersConfig, setSelectedProviderId)
  }

  return (
    <div className={cn("flex items-center gap-2 flex-wrap", className)}>
      <p className="text-sm text-muted-foreground">点击右方链接注册 302.AI 可以获得 1 美元 API 额度</p>
      <div className="flex items-center gap-2">
        <Button
          render={<a href="https://share.302.ai/8o2r7P" target="_blank" rel="noreferrer noopener" />}
          size="sm"
          className="bg-yellow-500 hover:bg-yellow-500/90"
        >
          注册获取免费 API Key
        </Button>
        <Button size="sm" variant="outline" onClick={handleAddAI302Provider} className="text-black dark:text-white">
          添加 302.AI 配置
        </Button>
      </div>
    </div>
  )
}
