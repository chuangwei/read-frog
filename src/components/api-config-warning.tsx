import { sendMessage } from "@/utils/message"
import { cn } from "@/utils/styles/utils"

export function APIConfigWarning({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-md border border-amber-500 bg-amber-100 px-2 py-1.5 text-center text-sm font-medium dark:bg-amber-900",
        className,
      )}
    >
      您必须先
      {" "}
      <a
        href="https://readfrog.app/docs/api-key"
        target="_blank"
        rel="noreferrer"
        className="underline"
      >
        设置 API Key
      </a>
      {" "}
      在
      {" "}
      <button
        type="button"
        className="cursor-pointer underline"
        onClick={() => sendMessage("openOptionsPage", undefined)}
      >
        选项
      </button>
      {" "}
      页
      .
    </div>
  )
}
