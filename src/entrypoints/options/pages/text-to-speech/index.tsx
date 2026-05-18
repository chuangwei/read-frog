import { PageLayout } from "../../components/page-layout"
import { TtsConfig } from "./tts-config"

export function TextToSpeechPage() {
  return (
    <PageLayout title="文本转语音" innerClassName="*:border-b [&>*:last-child]:border-b-0">
      <TtsConfig />
    </PageLayout>
  )
}
