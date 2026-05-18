import type { FloatingButtonSide as FloatingButtonSideValue } from "@/types/config/floating-button"
import { useAtom } from "jotai"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/base-ui/select"
import { floatingButtonSideSchema } from "@/types/config/floating-button"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

const items = [
  { value: "right", label: "右侧" },
  { value: "left", label: "左侧" },
] satisfies Array<{ value: FloatingButtonSideValue, label: string }>

export function FloatingButtonSide() {
  const [floatingButton, setFloatingButton] = useAtom(
    configFieldsAtomMap.floatingButton,
  )

  return (
    <ConfigCard
      id="floating-button-side"
      title="按钮位置"
      description="选择悬浮按钮停靠在页面的哪一侧"
    >
      <div className="w-full flex justify-end">
        <Select
          items={items}
          value={floatingButton.side}
          onValueChange={(value) => {
            const parsedValue = floatingButtonSideSchema.safeParse(value)
            if (!parsedValue.success)
              return
            void setFloatingButton({ ...floatingButton, side: parsedValue.data })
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
