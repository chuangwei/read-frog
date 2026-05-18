import { Icon } from "@iconify/react/dist/iconify.js"
import { useMutation, useQuery } from "@tanstack/react-query"
import { useAtomValue } from "jotai"
import { toast } from "sonner"
import { Button } from "@/components/ui/base-ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/base-ui/empty"
import { ConfigCard } from "@/entrypoints/options/components/config-card"
import { configAtom } from "@/utils/atoms/config"
import { addBackup, getAllBackupsWithMetadata } from "@/utils/backup/storage"
import { EXTENSION_VERSION } from "@/utils/constants/app"
import { MAX_BACKUPS_COUNT } from "@/utils/constants/backup"
import { queryClient } from "@/utils/tanstack-query"
import { BackupConfigItem } from "./components/backup-config-item"

export function ConfigBackup() {
  const { data: backupsWithMetadata, isPending } = useQuery({
    queryKey: ["config-backups"],
    queryFn: () => getAllBackupsWithMetadata(),
  })

  return (
    <ConfigCard
      id="config-backup"
      title="配置备份"
      description={`如果配置发生变化，每小时会自动创建备份。您可以在这里恢复之前的配置。（最多 ${MAX_BACKUPS_COUNT} 个备份）`}
    >
      <div className="space-y-4">
        {isPending && (
          <div className="text-center text-muted-foreground py-8">
            正在加载备份...
          </div>
        )}

        {backupsWithMetadata && backupsWithMetadata?.length === 0 && (
          <EmptyState />
        )}
        {backupsWithMetadata && backupsWithMetadata?.length > 0 && (
          <>
            <Toolbar />
            {backupsWithMetadata.map(backupWithMetadata => (
              <BackupConfigItem
                key={backupWithMetadata.id}
                backupId={backupWithMetadata.id}
                backupMetadata={backupWithMetadata.metadata}
                backup={{
                  schemaVersion: backupWithMetadata.schemaVersion,
                  config: backupWithMetadata.config,
                }}
              />
            ))}
          </>
        )}
      </div>
    </ConfigCard>
  )
}

function Toolbar() {
  const currentConfig = useAtomValue(configAtom)
  const { mutate: backupConfig, isPending: isBackingUp } = useMutation({
    mutationFn: async () => {
      await addBackup(currentConfig, EXTENSION_VERSION)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["config-backups"] })
      toast.success("备份创建成功")
    },
  })
  return (
    <div className="flex justify-end">
      <Button disabled={isBackingUp} onClick={() => backupConfig()}>
        <Icon icon="tabler:plus" />
        立即备份
      </Button>
    </div>
  )
}

function EmptyState() {
  const currentConfig = useAtomValue(configAtom)
  const { mutate: backupConfig, isPending: isBackingUp } = useMutation({
    mutationFn: async () => {
      await addBackup(currentConfig, EXTENSION_VERSION)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["config-backups"] })
      toast.success("备份创建成功")
    },
  })
  return (
    <Empty className="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon icon="tabler:file-off" />
        </EmptyMedia>
        <EmptyTitle>暂无可用备份</EmptyTitle>
        <EmptyDescription>
          如果配置发生变化，每小时会自动创建备份。
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" size="sm" disabled={isBackingUp} onClick={() => backupConfig()}>
          立即备份
        </Button>
      </EmptyContent>
    </Empty>
  )
}
