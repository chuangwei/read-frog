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

export function ClearCacheConfig() {
  const [open, setOpen] = useState(false)
  const [isClearing, setIsClearing] = useState(false)

  async function handleClearCache() {
    try {
      setIsClearing(true)
      await sendMessage("clearAllTranslationRelatedCache")
    }
    catch (error) {
      console.error("Failed to clear cache:", error)
    }
    finally {
      setIsClearing(false)
      setOpen(false)
    }
  }

  return (
    <ConfigCard id="clear-cache" title="清理缓存" description="清理浏览器中的所有翻译缓存">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <div className="w-full flex justify-end">
          <AlertDialogTrigger render={<Button variant="destructive" disabled={isClearing} />}>
            <IconTrash className="size-4" />
            {isClearing ? "清理中..." : "清理缓存"}
          </AlertDialogTrigger>
        </div>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>清理缓存</AlertDialogTitle>
            <AlertDialogDescription>
              此操作将清理所有翻译缓存。此操作无法撤销。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={handleClearCache} disabled={isClearing}>
              {isClearing ? "清理中..." : "确认"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfigCard>
  )
}
