import type { FloatingButtonClickAction as FloatingButtonClickActionValue } from "@/types/config/floating-button"
import { useAtom } from "jotai"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/base-ui/select"
import { floatingButtonClickActionSchema } from "@/types/config/floating-button"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

const items = [
  { value: "panel", label: "打开侧边栏" },
  { value: "translate", label: "切换页面翻译" },
] satisfies Array<{ value: FloatingButtonClickActionValue, label: string }>

export function FloatingButtonClickAction() {
  const [floatingButton, setFloatingButton] = useAtom(
    configFieldsAtomMap.floatingButton,
  )

  return (
    <ConfigCard
      id="floating-button-click-action"
      title="点击行为"
      description="选择点击悬浮按钮时执行的操作"
    >
      <div className="w-full flex justify-end">
        <Select
          items={items}
          value={floatingButton.clickAction}
          onValueChange={(value) => {
            const parsedValue = floatingButtonClickActionSchema.safeParse(value)
            if (!parsedValue.success)
              return
            void setFloatingButton({ ...floatingButton, clickAction: parsedValue.data })
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" className="min-w-fit">
            <SelectGroup>
              {items.map(item => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </ConfigCard>
  )
}
