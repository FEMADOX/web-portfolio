'use client'

import { Settings2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIntroductionStage } from '@/contexts/IntroductionContext'
import { useLanguageContext } from '@/contexts/LanguageContext'
import { introCopy } from './copy'

export default function ReplayIntroductionButton() {
  const lang = useLanguageContext()
  const { replayRequest, replayIntroduction } = useIntroductionStage()
  const label = introCopy[lang].configure

  return (
    <Button
      type="button"
      variant="control"
      size="icon"
      className="size-11"
      aria-label={label}
      aria-haspopup="dialog"
      aria-busy={replayRequest !== null}
      title={label}
      data-introduction-replay
      disabled={replayRequest !== null}
      onClick={event => {
        replayIntroduction(event.currentTarget)
      }}
    >
      <Settings2 aria-hidden="true" />
    </Button>
  )
}
