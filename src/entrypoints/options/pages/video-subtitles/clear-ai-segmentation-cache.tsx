import { IconTrash } from "@tabler/icons-react"
import { useState } from "react"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/base-ui/alert-dialog"
import { Button } from "@/components/ui/base-ui/button"
import { sendMessage } from "@/utils/message"
import { ConfigCard } from "../../components/config-card"

export function ClearAiSegmentationCache() {
  const [open, setOpen] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  async function handleClearCache() {
    try {
      setIsClearing(true)
      await sendMessage("clearAiSegmentationCache")
    }
    catch (error) {
      console.error("Failed to clear AI segmentation cache:", error)
    }
    finally {
      setIsClearing(false)
      setOpen(false)
    }
  }

  return (
    <ConfigCard
      id="clear-ai-segmentation-cache"
      title="清除 AI 断句缓存"
      description="这将删除所有已缓存的 AI 断句结果。下次播放启用 AI 断句的视频时，将重新处理字幕。"
    >
      <AlertDialog open={open} onOpenChange={setOpen}>
        <div className="w-full flex justify-end">
          <AlertDialogTrigger render={<Button variant="destructive" disabled={isClearing} />}>
            <IconTrash className="size-4" />
            {isClearing ? "清除中..." : "清除缓存"}
          </AlertDialogTrigger>
        </div>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>清除 AI 断句缓存</AlertDialogTitle>
            <AlertDialogDescription>
              这将删除所有已缓存的 AI 断句结果。下次播放启用 AI 断句的视频时，将重新处理字幕。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleClearCache} disabled={isClearing}>
              {isClearing ? "清除中..." : "确认"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfigCard>
  )
}
