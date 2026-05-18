import { deepmerge } from "deepmerge-ts"
import { useAtom } from "jotai"
import { HelpTooltip } from "@/components/help-tooltip"
import { Field, FieldContent, FieldLabel } from "@/components/ui/base-ui/field"
import { Switch } from "@/components/ui/base-ui/switch"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { ConfigCard } from "../../components/config-card"

export function SubtitlesConfig() {
  const [videoSubtitlesConfig, setVideoSubtitlesConfig] = useAtom(configFieldsAtomMap.videoSubtitles)

  return (
    <ConfigCard
      id="subtitles-config"
      title="视频字幕"
      description="当前仅支持 YouTube 视频字幕"
    >
      <div className="space-y-6">
        <Field orientation="horizontal">
          <FieldContent className="self-center">
            <FieldLabel htmlFor="video-subtitles-toggle">
              开启视频字幕
              <HelpTooltip>启用后，YouTube 播放器控制栏会出现翻译按钮。点击即可开始翻译字幕。</HelpTooltip>
            </FieldLabel>
          </FieldContent>
          <Switch
            id="video-subtitles-toggle"
            checked={videoSubtitlesConfig?.enabled ?? false}
            onCheckedChange={(checked) => {
              void setVideoSubtitlesConfig(
                deepmerge(videoSubtitlesConfig, {
                  enabled: checked,
                }),
              )
            }}
          />
        </Field>

        <Field orientation="horizontal">
          <FieldContent className="self-center">
            <FieldLabel htmlFor="video-subtitles-autostart">
              自动开启字幕
              <HelpTooltip>当视频加载完成后，自动开启字幕翻译。</HelpTooltip>
            </FieldLabel>
          </FieldContent>
          <Switch
            id="video-subtitles-autostart"
            checked={videoSubtitlesConfig?.autoStart ?? false}
            onCheckedChange={(checked) => {
              void setVideoSubtitlesConfig(
                deepmerge(videoSubtitlesConfig, {
                  autoStart: checked,
                }),
              )
            }}
          />
        </Field>

        <Field orientation="horizontal">
          <FieldContent className="self-center">
            <FieldLabel htmlFor="video-subtitles-ai-segmentation">
              启用 AI 智能断句
              <HelpTooltip>使用 AI 智能断句字幕，提升可读性。启用后时间轴由 AI 判断，可能出现时间轴错位。需要配置 LLM 翻译提供商。</HelpTooltip>
            </FieldLabel>
          </FieldContent>
          <Switch
            id="video-subtitles-ai-segmentation"
            checked={videoSubtitlesConfig?.aiSegmentation ?? false}
            onCheckedChange={(checked) => {
              void setVideoSubtitlesConfig(
                deepmerge(videoSubtitlesConfig, {
                  aiSegmentation: checked,
                }),
              )
            }}
          />
        </Field>
      </div>
    </ConfigCard>
  )
}
