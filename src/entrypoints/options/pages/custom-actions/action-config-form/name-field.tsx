import type { SelectionToolbarCustomAction } from "@/types/config/selection-toolbar"
import { useAtomValue } from "jotai"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { selectedCustomActionIdAtom } from "../atoms"
import { withForm } from "./form"

export const NameField = withForm({
  ...{ defaultValues: {} as SelectionToolbarCustomAction },
  render: function Render({ form }) {
    const selectionToolbarConfig = useAtomValue(configFieldsAtomMap.selectionToolbar)
    const selectedActionId = useAtomValue(selectedCustomActionIdAtom)
    const customActions = selectionToolbarConfig.customActions ?? []

    return (
      <form.AppField
        name="name"
        validators={{
          onChange: ({ value }) => {
            if (!value.trim()) {
              return "名称不能为空"
            }
            const duplicate = customActions.find(action =>
              action.name === value && action.id !== selectedActionId,
            )
            if (duplicate) {
              return `重复的指令名称 "${value}"`
            }
            return undefined
          },
        }}
      >
        {field => <field.InputFieldAutoSave formForSubmit={form} label="名称" />}
      </form.AppField>
    )
  },
})
