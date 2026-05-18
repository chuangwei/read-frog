import type { TranslatePromptObj } from "@/types/config/translate"
import { Icon } from "@iconify/react"
import { useAtom, useAtomValue } from "jotai"
import { useState } from "react"
import { Button } from "@/components/ui/base-ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/base-ui/field"
import { Input } from "@/components/ui/base-ui/input"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/base-ui/sheet"
import { QuickInsertableTextarea } from "@/components/ui/insertable-textarea"
import { DEFAULT_TRANSLATE_PROMPT_ID } from "@/utils/constants/prompt"
import { getRandomUUID } from "@/utils/crypto-polyfill"
import { cn } from "@/utils/styles/utils"
import { usePromptAtoms, usePromptInsertCells } from "./context"

export function ConfigurePrompt({
  originPrompt,
  className,
  ...props
}: {
  originPrompt?: TranslatePromptObj
  className?: string
} & React.ComponentProps<"button">) {
  const promptAtoms = usePromptAtoms()
  const insertCells = usePromptInsertCells()
  const [config, setConfig] = useAtom(promptAtoms.config)
  const isExportMode = useAtomValue(promptAtoms.exportMode)

  const inEdit = !!originPrompt
  const isDefault = originPrompt?.id === DEFAULT_TRANSLATE_PROMPT_ID

  const defaultPrompt = { id: getRandomUUID(), name: "", systemPrompt: "", prompt: "" }
  const initialPrompt = originPrompt ?? defaultPrompt

  const [prompt, setPrompt] = useState<TranslatePromptObj>(initialPrompt)

  const resetPrompt = () => {
    setPrompt(originPrompt ?? defaultPrompt)
  }

  const sheetTitle = isDefault
    ? "通用"
    : inEdit
      ? "编辑 Prompt"
      : "添加 Prompt"

  const clearCachePrompt = () => {
    setPrompt({
      id: getRandomUUID(),
      name: "",
      systemPrompt: "",
      prompt: "",
    })
  }

  const configurePrompt = () => {
    const _patterns = config.patterns

    setConfig({
      ...config,
      patterns: inEdit
        ? _patterns.map(p => p.id === prompt.id ? prompt : p)
        : [..._patterns, prompt],
    })

    clearCachePrompt()
  }

  return (
    <Sheet onOpenChange={(open) => {
      if (open) {
        resetPrompt()
      }
    }}
    >
      {inEdit
        ? (
            <SheetTrigger render={<Button variant="ghost" className={cn("size-8", className)} disabled={isExportMode} {...props} />}>
              <Icon icon={isDefault ? "tabler:eye" : "tabler:pencil"} className="size-4" />
            </SheetTrigger>
          )
        : (
            <SheetTrigger render={<Button className={className} {...props} />}>
              <Icon icon="tabler:plus" className="size-4" />
              添加 Prompt
            </SheetTrigger>
          )}
      <SheetContent className="w-[400px] sm:w-[500px] sm:max-w-none">
        <SheetHeader>
          <SheetTitle>{sheetTitle}</SheetTitle>
        </SheetHeader>
        <FieldGroup className="flex-1 overflow-y-auto px-4">
          <Field>
            <FieldLabel htmlFor="prompt-name">标题</FieldLabel>
            <Input
              id="prompt-name"
              value={prompt.name}
              disabled={isDefault}
              onChange={(e) => {
                setPrompt({
                  ...prompt,
                  name: e.target.value,
                })
              }}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="system-prompt">系统提示词</FieldLabel>
            <QuickInsertableTextarea
              value={prompt.systemPrompt}
              className="min-h-40 max-h-80"
              disabled={isDefault}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt({ ...prompt, systemPrompt: e.target.value })}
              insertCells={insertCells}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="prompt">提示词</FieldLabel>
            <QuickInsertableTextarea
              value={prompt.prompt}
              className="max-h-60"
              disabled={isDefault}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt({ ...prompt, prompt: e.target.value })}
              insertCells={insertCells}
            />
          </Field>
        </FieldGroup>
        {!isDefault && (
          <SheetFooter>
            <SheetClose render={<Button onClick={configurePrompt} />}>
              保存
            </SheetClose>
            <SheetClose render={<Button variant="outline" />}>
              取消
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}
