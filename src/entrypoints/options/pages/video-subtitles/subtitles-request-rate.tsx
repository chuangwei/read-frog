import type { RequestQueueConfig } from "@/types/config/translate"
import { useAtom } from "jotai"
import { toast } from "sonner"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldGroup, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import { requestQueueConfigSchema } from "@/types/config/translate"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { MIN_TRANSLATE_CAPACITY, MIN_TRANSLATE_RATE } from "@/utils/constants/translate"
import { sendMessage } from "@/utils/message"
import { ConfigCard } from "../../components/config-card"

type KeyOfRequestQueueConfig = keyof RequestQueueConfig

export function SubtitlesRequestRate() {
  return (
    <ConfigCard
      id="subtitles-request-rate"
      title="字幕翻译速率"
      description={(
        <div>
          使用
          <a target="_blank" rel="noopener noreferrer" href="https://en.wikipedia.org/wiki/Token_bucket" aria-label="Learn more about the Token Bucket algorithm on Wikipedia"> Token Bucket </a>
          算法调整字幕翻译请求的处理速度
        </div>
      )}
    >
      <FieldGroup>
        <SubtitlesNumberSelector property="capacity" />
        <SubtitlesNumberSelector property="rate" />
      </FieldGroup>
    </ConfigCard>
  )
}

const propertyInfo = {
  capacity: {
    label: "最大突发请求数",
    description: "允许的临时突发请求数决定了在短时间内可以并发处理的最大字幕翻译请求数量",
  },
  rate: {
    label: "平均每秒请求数",
    description: "平均每秒字幕翻译请求数，但允许配置最大突发数以临时发送超额请求",
  },
}

const propertyMinAllowedValue = {
  capacity: MIN_TRANSLATE_CAPACITY,
  rate: MIN_TRANSLATE_RATE,
}

function SubtitlesNumberSelector({ property }: { property: KeyOfRequestQueueConfig }) {
  const [videoSubtitlesConfig, setVideoSubtitlesConfig] = useAtom(configFieldsAtomMap.videoSubtitles)
  const { requestQueueConfig } = videoSubtitlesConfig

  const currentConfigValue = requestQueueConfig[property]
  const minAllowedValue = propertyMinAllowedValue[property]

  const info = propertyInfo[property]

  return (
    <Field orientation="responsive">
      <FieldContent className="self-center">
        <FieldLabel htmlFor={`subtitles-${property}`}>
          {info.label}
          <HelpTooltip>{info.description}</HelpTooltip>
        </FieldLabel>
      </FieldContent>
      <Input
        id={`subtitles-${property}`}
        className="w-40 shrink-0"
        type="number"
        min={minAllowedValue}
        value={currentConfigValue}
        onChange={(e) => {
          const newConfigValue = Number(e.target.value)
          const configParseResult = requestQueueConfigSchema.partial().safeParse({ [property]: newConfigValue })
          if (configParseResult.success) {
            void setVideoSubtitlesConfig({
              ...videoSubtitlesConfig,
              requestQueueConfig: {
                ...videoSubtitlesConfig.requestQueueConfig,
                [property]: newConfigValue,
              },
            })
            void sendMessage("setSubtitlesRequestQueueConfig", {
              [property]: newConfigValue,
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
