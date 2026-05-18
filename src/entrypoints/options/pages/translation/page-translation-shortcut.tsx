import { useAtom } from "jotai"
import { ShortcutKeyRecorder } from "@/components/shortcut-key-recorder"
import { configFieldsAtomMap } from "@/utils/atoms/config"
import { DEFAULT_AUTO_TRANSLATE_SHORTCUT_KEY } from "@/utils/constants/translate"
import { ConfigCard } from "../../components/config-card"

export function PageTranslationShortcut() {
  const [translateConfig, setTranslateConfig] = useAtom(configFieldsAtomMap.translate)
  const shortcut = translateConfig.page.shortcut ?? DEFAULT_AUTO_TRANSLATE_SHORTCUT_KEY

  const updateShortcut = (shortcut: string) => {
    void setTranslateConfig({
      ...translateConfig,
      page: {
        ...translateConfig.page,
        shortcut,
      },
    })
  }

  return (
    <ConfigCard id="page-translation-shortcut" title="网页翻译快捷键" description="自定义翻译整个网页的快捷键">
      <ShortcutKeyRecorder shortcutKey={shortcut} onChange={updateShortcut} />
    </ConfigCard>
  )
}
