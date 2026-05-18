import { PromptConfigurator } from "@/components/prompt-configurator"
import { getChineseText } from "@/utils/chinese-text"
import { getTokenCellText, WEB_PAGE_PROMPT_TOKENS } from "@/utils/constants/prompt"
import { promptAtoms } from "./atoms"

export function PersonalizedPrompts() {
  const insertCells = WEB_PAGE_PROMPT_TOKENS.map(token => ({
    text: getTokenCellText(token),
    description: getChineseText(`options.translation.personalizedPrompts.editPrompt.promptCellInput.${token}`),
  }))

  return (
    <PromptConfigurator
      id="personalized-prompts"
      promptAtoms={promptAtoms}
      insertCells={insertCells}
      title="个性化 Prompt"
      description={(
        <p>
          自定义不同类型的 Prompt，可以在翻译时自行调整 Prompt 类型。Prompt 表示以用户身份发送给 LLM 的文本。
          {" "}
          <a
            href="https://github.com/mengxi-ream/read-frog/discussions/820"
            target="_blank"
            rel="noreferrer noopener"
            className="text-link hover:underline"
          >
            获取或分享社区 Prompt
          </a>
        </p>
      )}
    />
  )
}
