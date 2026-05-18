import { Icon } from "@iconify/react"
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
import { Input } from "@/components/ui/base-ui/input"
import { Label } from "@/components/ui/base-ui/label"
import { useExportConfig } from "@/hooks/use-export-config"
import { configAtom, writeConfigAtom } from "@/utils/atoms/config"
import { addBackup } from "@/utils/backup/storage"
import { migrateConfig } from "@/utils/config/migration"
import { EXTENSION_VERSION } from "@/utils/constants/app"
import { CONFIG_SCHEMA_VERSION } from "@/utils/constants/config"
import { queryClient } from "@/utils/tanstack-query"
import { ConfigCard } from "../../components/config-card"
import { ViewConfig } from "./components/view-config"

export function ManualConfigSync() {
  const config = useAtomValue(configAtom)
  return (
    <ConfigCard
      id="manual-config-sync"
      title="手动配置同步"
      description="手动导入和导出您的配置设置"
    >
      <div className="w-full space-y-4">
        <div className="text-end gap-3 flex justify-end">
          <ImportConfig />
          <ExportConfig />
        </div>
        <ViewConfig config={config} />
      </div>
    </ConfigCard>
  )
}

function ImportConfig() {
  const currentConfig = useAtomValue(configAtom)
  const setConfig = useSetAtom(writeConfigAtom)

  const { mutate: importConfig, isPending: isImporting } = useMutation({
    mutationFn: async (file: File) => {
      const fileContent = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (event) => {
          const result = event.target?.result
          if (typeof result === "string") {
            resolve(result)
          }
          else {
            reject(new Error("Invalid file content"))
          }
        }
        reader.onerror = () => reject(new Error("导入失败"))
        reader.readAsText(file)
      })

      const parsed = JSON.parse(fileContent) as {
        schemaVersion?: unknown
        config?: unknown
      }

      const importConfigSchemaVersion = parsed.schemaVersion
      if (typeof importConfigSchemaVersion !== "number" || !Number.isInteger(importConfigSchemaVersion)) {
        throw new TypeError("Invalid config schemaVersion")
      }

      if (parsed.config === undefined) {
        throw new TypeError("Missing config payload")
      }

      const newConfig = await migrateConfig(parsed.config, importConfigSchemaVersion)
      await addBackup(currentConfig, EXTENSION_VERSION)
      await setConfig(newConfig)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["config-backups"] })
      toast.success("配置导入成功")
    },
  })

  const handleImportConfig = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      importConfig(file)
    }
    e.target.value = ""
    e.target.files = null
  }

  return (
    <Button variant="outline" className="p-0" disabled={isImporting}>
      <Label htmlFor="import-config-file" className="w-full px-3">
        <Icon icon="tabler:file-import" className="size-4" />
        导入配置
      </Label>
      <Input
        type="file"
        id="import-config-file"
        className="hidden"
        accept=".json"
        onChange={handleImportConfig}
      />
    </Button>
  )
}

function ExportConfig() {
  const [open, setOpen] = useState(false)
  const config = useAtomValue(configAtom)

  const { mutate: exportConfig, isPending: isExporting } = useExportConfig({
    config,
    schemaVersion: CONFIG_SCHEMA_VERSION,
    onSuccess: () => {
      toast.success("配置导出成功")
    },
  })

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button disabled={isExporting} />}>
        <Icon icon="tabler:file-export" className="size-4" />
        导出配置
      </AlertDialogTrigger>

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
            <AlertDialogAction variant="secondary" onClick={() => exportConfig(true, { onSettled: () => setOpen(false) })} disabled={isExporting}>
              包含 API Keys
            </AlertDialogAction>
            <AlertDialogAction onClick={() => exportConfig(false, { onSettled: () => setOpen(false) })} disabled={isExporting}>
              不包含 API Keys
            </AlertDialogAction>
          </div>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
