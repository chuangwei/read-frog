import type { CustomActionTemplate } from "@/utils/constants/custom-action-templates"
import { Icon } from "@iconify/react"
import { DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/base-ui/dialog"
import { getChineseText } from "@/utils/chinese-text"
import { CUSTOM_ACTION_TEMPLATES } from "@/utils/constants/custom-action-templates"

function tTemplateKey(key: string) {
  return getChineseText(key)
}

export function AddActionDialog({ onSelect }: { onSelect: (template: CustomActionTemplate) => void }) {
  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>
          选择模板
        </DialogTitle>
        <DialogDescription>
          选择模板快速创建新的 AI 指令，或从空白开始。
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-2">
        {CUSTOM_ACTION_TEMPLATES.map(template => (
          <button
            key={template.id}
            type="button"
            className="flex items-center gap-3 rounded-xl border p-3 text-left transition-colors hover:bg-muted/70"
            onClick={() => onSelect(template)}
          >
            <Icon icon={template.icon} className="size-5 shrink-0 text-zinc-600 dark:text-zinc-300" />
            <div className="min-w-0">
              <div className="text-sm font-medium">{tTemplateKey(template.nameKey)}</div>
              <div className="text-xs text-muted-foreground">{tTemplateKey(template.descriptionKey)}</div>
            </div>
          </button>
        ))}
      </div>
    </DialogContent>
  )
}
