import { useAtom } from "jotai"
import { toast } from "sonner"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

const MIN_THRESHOLD = 100
const MAX_THRESHOLD = 1000

export function InputTranslationThreshold() {
  const [inputTranslation, setInputTranslation] = useAtom(
    configFieldsAtomMap.inputTranslation,
  )

  return (
    <ConfigCard
      id="input-translation-threshold-section"
      title="触发阈值"
      description="连续空格按键之间的时间间隔"
    >
      <Field orientation="responsive">
        <FieldContent className="self-center">
          <FieldLabel htmlFor="input-translation-threshold">
            阈值 (毫秒)
            <HelpTooltip>连续空格按键之间的时间间隔 (100-1000毫秒)</HelpTooltip>
          </FieldLabel>
        </FieldContent>
        <Input
          id="input-translation-threshold"
          className="w-40 shrink-0"
          type="number"
          min={MIN_THRESHOLD}
          max={MAX_THRESHOLD}
          step={50}
          value={inputTranslation.timeThreshold}
          onChange={(e) => {
            const newValue = Number(e.target.value)
            if (newValue >= MIN_THRESHOLD && newValue <= MAX_THRESHOLD) {
              void setInputTranslation({
                ...inputTranslation,
                timeThreshold: newValue,
              })
            }
            else {
              toast.error(`数值必须在 ${MIN_THRESHOLD} 到 ${MAX_THRESHOLD} 之间`)
            }
          }}
          onBlur={(e) => {
            // Format and clamp value on blur (removes leading zeros like 0000300 → 300)
            const rawValue = Number(e.target.value)
            const clampedValue = Math.min(MAX_THRESHOLD, Math.max(MIN_THRESHOLD, rawValue || MIN_THRESHOLD))
            void setInputTranslation({
              ...inputTranslation,
              timeThreshold: clampedValue,
            })
          }}
        />
      </Field>
    </ConfigCard>
  )
}
