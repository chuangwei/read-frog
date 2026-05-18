interface LLMStatusIndicatorProps {
  hasLLMProvider: boolean
  featureName: string
}

export function LLMStatusIndicator({ hasLLMProvider, featureName }: LLMStatusIndicatorProps) {
  return (
    <div className="flex items-center gap-1.5 mt-2">
      <div className={`size-2 rounded-full ${hasLLMProvider ? "bg-green-500" : "bg-orange-400"}`} />
      <span className="text-xs">
        {hasLLMProvider
          ? `已为${featureName}选择 LLM 提供商`
          : `没有为${featureName}选择 LLM 提供商`}
      </span>
    </div>
  )
}
