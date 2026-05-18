import { Icon } from "@iconify/react"
import { useAtomValue, useSetAtom } from "jotai"
import { Activity, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/base-ui/button"
import { useGoogleDriveAuth } from "@/hooks/use-google-drive-auth"
import { resolutionsAtom, unresolvedConfigsAtom } from "@/utils/atoms/google-drive-sync"
import { lastSyncTimeAtom } from "@/utils/atoms/last-sync-time"
import { clearAccessToken } from "@/utils/google-drive/auth"
import { syncConfig } from "@/utils/google-drive/sync"
import { logger } from "@/utils/logger"
import { ConfigCard } from "../../../components/config-card"
import { UnresolvedDialog } from "./components/unresolved-dialog"

export function GoogleDriveSyncCard() {
  const [isSyncing, setIsSyncing] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const { query: { data: authData }, invalidate: invalidateAuthData } = useGoogleDriveAuth()
  const setUnresolvedData = useSetAtom(unresolvedConfigsAtom)
  const setResolutions = useSetAtom(resolutionsAtom)
  const lastSyncTime = useAtomValue(lastSyncTimeAtom)

  const handleSync = async () => {
    setIsSyncing(true)

    const result = await syncConfig()

    if (result.status === "unresolved") {
      setUnresolvedData(result.data)
      setIsOpen(true)
    }
    else if (result.status === "success") {
      const messages = {
        "uploaded": "本地配置已上传至云端",
        "downloaded": "已应用远程配置",
        "same-changes": "本地和远程修改一致，已同步",
        "no-change": "已是最新状态",
      } as const
      toast.success(messages[result.action])
    }
    else {
      logger.error("Google Drive sync error", result.error)
      toast.error("同步失败，请重试", {
        description: result.error.message,
      })
    }

    setIsSyncing(false)
  }

  const handleLogout = async () => {
    await clearAccessToken()
    void invalidateAuthData()
    toast.success("已登出 Google 账号")
  }

  const handleDialogClose = (success: boolean) => {
    setIsOpen(false)
    setResolutions({})
    if (success) {
      toast.success("冲突已解决并同步至本地和云端")
    }
    else {
      toast.error("同步失败，请重试")
    }
  }

  const formatLastSyncTime = (timestamp: number): string => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <>
      <ConfigCard
        id="google-drive-sync"
        title="Google Drive 云端同步"
        description={(
          <div className="flex flex-col gap-2">
            远端配置较新时下载，本地配置较新时上传
            <Activity mode={authData?.isAuthenticated ? "visible" : "hidden"}>
              <div className="flex items-center gap-2 text-sm">
                {authData?.userInfo?.picture && (
                  <img src={authData.userInfo.picture} alt="Google Account" className="size-5 border rounded-full" />
                )}
                <span className="text-sm text-muted-foreground">{authData?.userInfo?.email}</span>
              </div>
            </Activity>
          </div>
        )}
      >
        <div className="w-full flex flex-col items-end gap-4">
          <div className="flex flex-col gap-2 items-end">
            <div className="flex gap-2">
              <Button
                onClick={handleSync}
                disabled={isSyncing}
              >
                <Icon icon="logos:google-drive" className="size-4" />
                {isSyncing
                  ? "同步中..."
                  : "同步到 Google Drive"}
              </Button>
            </div>
            <Activity mode={lastSyncTime ? "visible" : "hidden"}>
              <span className="text-xs text-muted-foreground">
                最后同步时间
                :
                {" "}
                {lastSyncTime && formatLastSyncTime(lastSyncTime)}
              </span>
            </Activity>
          </div>
          <Activity mode={authData?.isAuthenticated ? "visible" : "hidden"}>
            <Button variant="outline" onClick={handleLogout}>
              登出账号
            </Button>
          </Activity>
        </div>
      </ConfigCard>

      <UnresolvedDialog
        open={isOpen}
        onResolved={() => handleDialogClose(true)}
        onCancelled={() => handleDialogClose(false)}
      />
    </>
  )
}
