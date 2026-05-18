import type { SavedItemCreateInput } from "@/types/saved-item"
import { IconBookmarkPlus, IconCheck, IconLoader2 } from "@tabler/icons-react"
import { useMutation } from "@tanstack/react-query"
import { useCallback, useMemo, useState } from "react"
import { toast } from "sonner"
import { buttonVariants } from "@/components/ui/base-ui/button"
import { sendMessage } from "@/utils/message"
import { cn } from "@/utils/styles/utils"
import { SelectionPopoverTooltip, SelectionToolbarTooltip, useSelectionTooltipState } from "./selection-tooltip"

export function SaveItemButton({
  className,
  disabled,
  item,
  tooltipScope = "popover",
}: {
  className?: string
  disabled?: boolean
  item: SavedItemCreateInput | null
  tooltipScope?: "popover" | "toolbar"
}) {
  const itemKey = useMemo(() => {
    if (!item) {
      return null
    }

    return [
      item.type,
      item.sourceText,
      item.url ?? "",
      item.title ?? "",
      item.contextText ?? "",
    ].join("\0")
  }, [item])
  const [savedItemKey, setSavedItemKey] = useState<string | null>(null)
  const saved = itemKey !== null && savedItemKey === itemKey
  const { handlePress, onOpenChange: handleTooltipOpenChange, open: tooltipOpen } = useSelectionTooltipState()
  const Tooltip = tooltipScope === "toolbar" ? SelectionToolbarTooltip : SelectionPopoverTooltip
  const saveMutation = useMutation({
    mutationFn: async (input: SavedItemCreateInput) => {
      return sendMessage("createSavedItem", input)
    },
    onSuccess: () => {
      setSavedItemKey(itemKey)
      toast.success("已保存")
    },
    onError: (error) => {
      toast.error("保存失败", {
        description: error instanceof Error ? error.message : undefined,
      })
    },
    meta: {
      suppressToast: true,
    },
  })

  const handleClick = useCallback(() => {
    handlePress()

    if (!item || disabled || saveMutation.isPending) {
      return
    }

    saveMutation.mutate(item)
  }, [disabled, handlePress, item, saveMutation])

  const title = saved ? "已保存" : "保存"
  const isDisabled = disabled || !item || saveMutation.isPending

  return (
    <Tooltip
      content={title}
      open={tooltipOpen}
      onOpenChange={handleTooltipOpenChange}
      render={(
        <button
          type="button"
          className={cn(buttonVariants({ variant: "ghost-secondary", size: "icon-sm" }), className)}
          onClick={handleClick}
          disabled={isDisabled}
          aria-label={title}
          title={title}
        />
      )}
    >
      {saveMutation.isPending
        ? <IconLoader2 className="animate-spin" />
        : saved
          ? <IconCheck className="text-green-500" />
          : <IconBookmarkPlus />}
    </Tooltip>
  )
}
