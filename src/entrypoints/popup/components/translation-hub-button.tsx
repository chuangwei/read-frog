import { Icon } from "@iconify/react"
import { browser } from "#imports"
import { Button } from "@/components/ui/base-ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/base-ui/tooltip"

export function TranslationHubButton() {
  const handleClick = async () => {
    await browser.tabs.create({
      url: browser.runtime.getURL("/translation-hub.html"),
    })
  }

  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost" size="icon" onClick={handleClick} />}>
        <Icon icon="tabler:language-hiragana" />
      </TooltipTrigger>
      <TooltipContent className="max-w-[200px] text-wrap">
        一次性调用多个翻译模型翻译文本
      </TooltipContent>
    </Tooltip>
  )
}
