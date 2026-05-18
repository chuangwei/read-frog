import type { ConfigBackup, ConfigBackupMetadata } from "@/types/backup"
import { Icon } from "@iconify/react/dist/iconify.js"
import { useMutation } from "@tanstack/react-query"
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
import { ButtonGroup } from "@/components/ui/base-ui/button-group"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/base-ui/dropdown-menu"
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemTitle } from "@/components/ui/base-ui/item"
import { Spinner } from "@/components/ui/base-ui/spinner"
import { useExportConfig } from "@/hooks/use-export-config"
import { configAtom, writeConfigAtom } from "@/utils/atoms/config"
import { addBackup, isSameAsLatestBackup, removeBackup } from "@/utils/backup/storage"
import { migrateConfig } from "@/utils/config/migration"
import { EXTENSION_VERSION } from "@/utils/constants/app"
import { CONFIG_SCHEMA_VERSION } from "@/utils/constants/config"
import { queryClient } from "@/utils/tanstack-query"
import { ViewConfig } from "../../components/view-config"

interface BackupConfigItemProps {
  backupId: string
  backupMetadata: ConfigBackupMetadata
  backup: ConfigBackup
}

export function BackupConfigItem({ backupId, backupMetadata, backup }: BackupConfigItemProps) {
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString()
  }

  return (
    <Item variant="muted">
      <ItemContent>
        <ItemTitle>{formatDate(backupMetadata.createdAt)}</ItemTitle>
        <ItemDescription className="text-xs flex flex-wrap items-center gap-x-4">
          <span>
            扩展版本：
            {" "}
            {backupMetadata.extensionVersion}
          </span>
          <span>
            配置版本：
            {" "}
            {backup.schemaVersion}
          </span>
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <ButtonGroup>
          <RestoreButton backup={backup} />
          <MoreOptions backupId={backupId} backup={backup} />
        </ButtonGroup>
      </ItemActions>
      <ItemFooter><ViewConfig config={backup.config} size="sm" /></ItemFooter>
    </Item>
  )
}

function RestoreButton({ backup }: { backup: ConfigBackup }) {
  const [open, setOpen] = useState(false)
  const currentConfig = useAtomValue(configAtom)
  const setConfig = useSetAtom(writeConfigAtom)

  const { mutate: restoreBackup, isPending: isRestoring } = useMutation({
    mutationFn: async (backup: ConfigBackup) => {
      const migratedBackup = await migrateConfig(backup.config, backup.schemaVersion)

      const isSame = await isSameAsLatestBackup(currentConfig, CONFIG_SCHEMA_VERSION)

      if (!isSame) {
        await addBackup(currentConfig, EXTENSION_VERSION)
      }
      await setConfig(migratedBackup)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["config-backups"] })
      toast.success("配置恢复成功")
    },
  })

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="outline" size="sm" disabled={isRestoring} />}>
        {isRestoring ? <Spinner /> : <Icon icon="tabler:restore" />}
        恢复
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>恢复配置备份？</AlertDialogTitle>
          <AlertDialogDescription>
            如果当前配置与最新备份不同，将自动备份您的当前配置。如果备份数量超过限制，最旧的备份可能会被删除。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction onClick={() => restoreBackup(backup, { onSettled: () => setOpen(false) })} disabled={isRestoring}>
            恢复
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

function MoreOptions({ backupId, backup }: { backupId: string, backup: ConfigBackup }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [showExportDialog, setShowExportDialog] = useState(false)

  const { mutate: deleteBackup, isPending: isDeleting } = useMutation({
    mutationFn: async (backupId: string) => {
      await removeBackup(backupId)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["config-backups"] })
    },
  })

  const { mutate: exportConfig, isPending: isExporting } = useExportConfig({
    config: backup.config,
    schemaVersion: backup.schemaVersion,
  })

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger render={<Button variant="outline" size="icon-sm" disabled={isExporting || isDeleting} />}>
          <Icon icon="tabler:dots" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-40" align="end">
          <DropdownMenuItem onClick={() => setShowExportDialog(true)} disabled={isExporting}>
            <Icon icon="tabler:file-export" />
            导出
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setShowDeleteDialog(true)}>
            <Icon icon="tabler:trash" />
            删除
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>删除备份？</AlertDialogTitle>
            <AlertDialogDescription>您确定要删除此备份吗？此操作无法撤销。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={() => deleteBackup(backupId, { onSettled: () => setShowDeleteDialog(false) })} disabled={isDeleting}>
              删除
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={showExportDialog} onOpenChange={setShowExportDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>选择导出选项</AlertDialogTitle>
            <AlertDialogDescription>
              请选择是否在导出的配置中包含 API Keys。包含 API Keys 可能会泄露敏感信息，建议仅在安全环境下使用。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex justify-between!">
            <AlertDialogCancel>取消</AlertDialogCancel>
            <div className="flex gap-2">
              <AlertDialogAction variant="secondary" onClick={() => exportConfig(true, { onSettled: () => setShowExportDialog(false) })} disabled={isExporting}>
                包含 API Keys
              </AlertDialogAction>
              <AlertDialogAction onClick={() => exportConfig(false, { onSettled: () => setShowExportDialog(false) })} disabled={isExporting}>
                不包含 API Keys
              </AlertDialogAction>
            </div>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
