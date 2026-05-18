import { deepmerge } from "deepmerge-ts"
import { useAtom } from "jotai"
import { Field, FieldLabel } from "@/components/ui/base-ui/field"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/base-ui/select"
import { pageTranslateRangeSchema } from "@/types/config/translate"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { getChineseText } from "@/utils/chinese-text"
import { ConfigCard } from "../../components/config-card"

export function TranslateRange() {
  return (
    <ConfigCard id="translate-range" title="翻译范围" description="选择是仅翻译主要内容还是翻译页面上的所有内容。">
      <TranslateRangeSelector />
    </ConfigCard>
  )
}

function TranslateRangeSelector() {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  return (
    <Field>
      <FieldLabel nativeLabel={false} render={<div />}>
        翻译范围
      </FieldLabel>
      <Select
        value={translateConfig.page.range}
        onValueChange={(value) => {
          if (!value)
            return
          void setTranslateConfig(
            deepmerge(translateConfig, { page: { range: value } }),
          )
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue>
            {getChineseText(`options.translation.translateRange.range.${translateConfig.page.range}`)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {pageTranslateRangeSchema.options.map(range => (
              <SelectItem key={range} value={range}>
                {getChineseText(`options.translation.translateRange.range.${range}`)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  )
}
