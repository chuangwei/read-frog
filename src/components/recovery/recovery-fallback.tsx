import { IconAlertCircle } from "@tabler/icons-react"
import { useAtomValue, useSetAtom } from "jotai"
import { useState } from "react"
import { toast } from "sonner"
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
import { useExportConfig } from "@/hooks/use-export-config"
import { configAtom, writeConfigAtom } from "@/utils/atoms/config"
import { CONFIG_SCHEMA_VERSION, DEFAULT_CONFIG } from "@/utils/constants/config"
import { Alert, AlertDescription, AlertTitle } from "../ui/base-ui/alert"

interface RecoveryFallbackProps {
  error: Error | null
  onRecovered: () => void
}

export function RecoveryFallback({ error, onRecovered }: RecoveryFallbackProps) {
  const config = useAtomValue(configAtom)
  const setConfig = useSetAtom(writeConfigAtom)
  const [isResetting, setIsResetting] = useState(false)

  const { mutate: exportConfig, isPending: isExporting } = useExportConfig({
    config,
    schemaVersion: CONFIG_SCHEMA_VERSION,
  })

  const handleResetConfig = async () => {
    setIsResetting(true)
    try {
      await setConfig(DEFAULT_CONFIG)
      toast.success("恢复完成，设置已重置")
      onRecovered()
    }
    catch {
      toast.error("恢复失败，无法重置设置")
    }
    finally {
      setIsResetting(false)
    }
  }

  return (
    <div className="w-full min-h-full p-4 md:p-6">
      <div className="mx-auto max-w-xl rounded-xl border bg-card p-4 md:p-6 space-y-4">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">应用发生异常</h2>
          <p className="text-sm text-muted-foreground">已进入恢复模式。你可以先导出当前设置作为备份，再重置设置后重试。</p>
        </div>

        {error?.message && (
          <Alert variant="destructive">
            <IconAlertCircle />
            <AlertTitle>错误详情</AlertTitle>
            <AlertDescription>{error.message}</AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">先备份当前设置（推荐）</p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={() => exportConfig(true)}
              disabled={isExporting || isResetting}
            >
              导出（包含 API Keys）
            </Button>
            <Button
              variant="outline"
              onClick={() => exportConfig(false)}
              disabled={isExporting || isResetting}
            >
              导出（不包含 API Keys）
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium">恢复选项</p>
          <Button onClick={() => window.location.reload()}>
            刷新页面
          </Button>
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" disabled={isExporting || isResetting} />}>
              重置为默认设置
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>确认重置设置？</AlertDialogTitle>
                <AlertDialogDescription>
                  这会用默认设置覆盖当前设置。
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>取消</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={handleResetConfig}
                  disabled={isResetting}
                >
                  重置
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  )
}
