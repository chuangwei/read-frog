import type { PreloadConfig as PreloadConfigType } from "@/types/config/translate"
import { useAtom } from "jotai"
import { toast } from "sonner"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldGroup, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import { preloadConfigSchema } from "@/types/config/translate"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { MAX_PRELOAD_MARGIN, MAX_PRELOAD_THRESHOLD, MIN_PRELOAD_MARGIN, MIN_PRELOAD_THRESHOLD } from "@/utils/constants/translate"
import { ConfigCard } from "../../components/config-card"

type KeyOfPreloadConfig = keyof PreloadConfigType

export function PreloadConfig() {
  return (
    <ConfigCard
      id="preload-config"
      title="预翻译范围"
      description="控制视口下方多少内容会被预先翻译，以节省 API 费用"
    >
      <FieldGroup>
        <PreloadNumberSelector property="margin" />
        <PreloadNumberSelector property="threshold" />
      </FieldGroup>
    </ConfigCard>
  )
}

const propertyInfo = {
  margin: {
    label: () => "预加载距离（像素）",
    description: () => "距离视口多远时开始翻译内容。较小的值可节省 API 费用，但滚动时可能会有延迟。",
  },
  threshold: {
    label: () => "可见度阈值",
    description: () => "触发翻译所需的元素可见度百分比（0-1）。较高的值会延迟翻译，直到更多元素可见。",
  },
}

const propertyConstraints = {
  margin: { min: MIN_PRELOAD_MARGIN, max: MAX_PRELOAD_MARGIN, step: 100 },
  threshold: { min: MIN_PRELOAD_THRESHOLD, max: MAX_PRELOAD_THRESHOLD, step: 0.1 },
}

function PreloadNumberSelector({ property }: { property: KeyOfPreloadConfig }) {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  const { preload } = translateConfig.page

  const currentConfigValue = preload[property]
  const constraints = propertyConstraints[property]
  const info = propertyInfo[property]

  return (
    <Field orientation="responsive">
      <FieldContent className="self-center">
        <FieldLabel htmlFor={`preload-${property}`}>
          {info.label()}
          <HelpTooltip>{info.description()}</HelpTooltip>
        </FieldLabel>
      </FieldContent>
      <Input
        id={`preload-${property}`}
        className="w-40 shrink-0"
        type="number"
        min={constraints.min}
        max={constraints.max}
        step={constraints.step}
        value={currentConfigValue}
        onChange={(e) => {
          const newConfigValue = Number(e.target.value)
          const configParseResult = preloadConfigSchema.partial().safeParse({ [property]: newConfigValue })
          if (configParseResult.success) {
            void setTranslateConfig({
              ...translateConfig,
              page: {
                ...translateConfig.page,
                preload: {
                  ...translateConfig.page.preload,
                  [property]: newConfigValue,
                },
              },
            })
          }
          else {
            toast.error(configParseResult.error?.issues[0].message)
          }
        }}
      />
    </Field>
  )
}
