import { IconRefresh } from "@tabler/icons-react"
import { useSetAtom } from "jotai"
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
import { writeConfigAtom } from "@/utils/atoms/config"
import { DEFAULT_CONFIG } from "@/utils/constants/config"
import { ConfigCard } from "../../components/config-card"

export function ResetConfig() {
  const [open, setOpen] = useState(false)
  const setConfig = useSetAtom(writeConfigAtom)
  async function resetToDefaultConfig() {
    await setConfig(DEFAULT_CONFIG)
    setOpen(false)
  }

  return (
    <ConfigCard id="reset-config" title="恢复默认配置" description="将所有配置重置为默认">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <div className="w-full flex justify-end">
          <AlertDialogTrigger render={<Button variant="destructive" />}>
            <IconRefresh className="size-4" />
            重置配置
          </AlertDialogTrigger>
        </div>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>恢复默认配置</AlertDialogTitle>
            <AlertDialogDescription>
              该操作将清空您的所有自定义配置，并将其重置为默认值，请确认是否清除。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={resetToDefaultConfig}>
              确认
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </ConfigCard>
  )
}
