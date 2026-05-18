import type { BatchQueueConfig } from "@/types/config/translate"
import { Icon } from "@iconify/react"
import { useAtom } from "jotai"
import { Link } from "react-router"
import { toast } from "sonner"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldGroup, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import { useBatchRequestRecords } from "@/hooks/use-batch-request-record"
import { batchQueueConfigSchema } from "@/types/config/translate"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { calculateAverageSavePercentage } from "@/utils/batch-request-record"
import { MIN_BATCH_CHARACTERS, MIN_BATCH_ITEMS } from "@/utils/constants/translate"
import { sendMessage } from "@/utils/message"
import { ConfigCard } from "../../components/config-card"

type KeyOfBatchQueueConfig = keyof BatchQueueConfig

export function RequestBatch() {
  return (
    <ConfigCard
      id="request-batch"
      title="批量翻译"
      description={(
        <div className="flex flex-col">
          <span>配置批量翻译时的字符数限制和最大段落数量（仅对大语言模型翻译有效）</span>
          <StatisticsLink />
        </div>
      )}
    >
      <FieldGroup>
        <BatchNumberSelector property="maxCharactersPerBatch" />
        <BatchNumberSelector property="maxItemsPerBatch" />
      </FieldGroup>
    </ConfigCard>
  )
}

function StatisticsLink() {
  const { currentPeriodRecords } = useBatchRequestRecords(7)

  const averageSavePercentage = calculateAverageSavePercentage(currentPeriodRecords)

  return (
    <Link
      className="text-primary hover:opacity-80 cursor-pointer transition-opacity"
      to="/statistics"
      target="_blank"
    >
      {`过去 7 天已为您节省约 ${averageSavePercentage} 成本`}
      {" "}
      <Icon icon="tabler:external-link" className="inline w-3.5 h-3.5" />
    </Link>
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

function BatchNumberSelector({ property }: { property: KeyOfBatchQueueConfig }) {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  const { batchQueueConfig } = translateConfig

  const currentConfigValue = batchQueueConfig[property]
  const minAllowedValue = propertyMinValue[property]

  const info = propertyInfo[property]

  return (
    <Field orientation="responsive">
      <FieldContent className="self-center">
        <FieldLabel htmlFor={`batch-${property}`}>
          {info.label}
          <HelpTooltip>{info.description}</HelpTooltip>
        </FieldLabel>
      </FieldContent>
      <Input
        id={`batch-${property}`}
        className="w-40 shrink-0"
        type="number"
        min={minAllowedValue}
        value={currentConfigValue}
        onChange={(e) => {
          const newConfigValue = Number(e.target.value)
          const configParseResult = batchQueueConfigSchema.partial().safeParse({ [property]: newConfigValue })
          if (configParseResult.success) {
            void setTranslateConfig({
              ...translateConfig,
              batchQueueConfig: {
                ...translateConfig.batchQueueConfig,
                [property]: newConfigValue,
              },
            })
            void sendMessage("setTranslateBatchQueueConfig", {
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
