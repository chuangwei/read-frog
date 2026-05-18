import { PromptConfigurator } from "@/components/prompt-configurator"
import { getChineseText } from "@/utils/chinese-text"
import { getTokenCellText, SUBTITLE_PROMPT_TOKENS } from "@/utils/constants/prompt"
import { promptAtoms } from "./atoms"

export function SubtitlesCustomPrompts() {
  const insertCells = SUBTITLE_PROMPT_TOKENS.map(token => ({
    text: getTokenCellText(token),
    description: getChineseText(`options.videoSubtitles.customPrompts.editPrompt.promptCellInput.${token}`),
  }))

  return (
    <PromptConfigurator
      id="subtitles-custom-prompts"
      promptAtoms={promptAtoms}
      insertCells={insertCells}
      title="自定义字幕提示词"
      description="自定义字幕翻译的提示词模板（与网页翻译提示词分离）"
    />
  )
}
