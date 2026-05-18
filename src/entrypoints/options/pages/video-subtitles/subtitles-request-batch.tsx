import type { BatchQueueConfig } from "@/types/config/translate"
import { useAtom } from "jotai"
import { toast } from "sonner"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldGroup, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import { batchQueueConfigSchema } from "@/types/config/translate"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { MIN_BATCH_CHARACTERS, MIN_BATCH_ITEMS } from "@/utils/constants/translate"
import { sendMessage } from "@/utils/message"
import { ConfigCard } from "../../components/config-card"

type KeyOfBatchQueueConfig = keyof BatchQueueConfig

export function SubtitlesRequestBatch() {
  return (
    <ConfigCard
      id="subtitles-request-batch"
      title="字幕批量翻译"
      description="配置批量翻译时的字符数限制和最大段落数量（仅对大语言模型翻译有效）"
    >
      <FieldGroup>
        <SubtitlesBatchNumberSelector property="maxCharactersPerBatch" />
        <SubtitlesBatchNumberSelector property="maxItemsPerBatch" />
      </FieldGroup>
    </ConfigCard>
  )
}

const propertyInfo = {
  maxCharactersPerBatch: {
    label: "最大字符数",
    description: "每个批量请求允许的最大字符数，用于控制单次翻译的内容量",
  },
  maxItemsPerBatch: {
    label: "最大段落数",
    description: "每个批量翻译的最大段落数，用于控制单次翻译的内容量",
  },
}

const propertyMinValue = {
  maxCharactersPerBatch: MIN_BATCH_CHARACTERS,
  maxItemsPerBatch: MIN_BATCH_ITEMS,
}

function SubtitlesBatchNumberSelector({ property }: { property: KeyOfBatchQueueConfig }) {
  const [videoSubtitlesConfig, setVideoSubtitlesConfig] = useAtom(configFieldsAtomMap.videoSubtitles)
  const { batchQueueConfig } = videoSubtitlesConfig

  const currentConfigValue = batchQueueConfig[property]
  const minAllowedValue = propertyMinValue[property]

  const info = propertyInfo[property]

  return (
    <Field orientation="responsive">
      <FieldContent className="self-center">
        <FieldLabel htmlFor={`subtitles-batch-${property}`}>
          {info.label}
          <HelpTooltip>{info.description}</HelpTooltip>
        </FieldLabel>
      </FieldContent>
      <Input
        id={`subtitles-batch-${property}`}
        className="w-40 shrink-0"
        type="number"
        min={minAllowedValue}
        value={currentConfigValue}
        onChange={(e) => {
          const newConfigValue = Number(e.target.value)
          const configParseResult = batchQueueConfigSchema.partial().safeParse({ [property]: newConfigValue })
          if (configParseResult.success) {
            void setVideoSubtitlesConfig({
              ...videoSubtitlesConfig,
              batchQueueConfig: {
                ...videoSubtitlesConfig.batchQueueConfig,
                [property]: newConfigValue,
              },
            })
            void sendMessage("setSubtitlesBatchQueueConfig", {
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
