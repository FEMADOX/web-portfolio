'use client'

import { useRouter } from 'next/navigation'
import type { RefObject } from 'react'
import type {
  IntroductionExperienceProps,
  IntroductionPreferences
} from '@/components/intro/types'
import {
  completeIntroduction,
  markExperienceHintSeen,
  queueIntroductionReturn,
  restoreIntroductionReturn
} from '@/lib/introduction'
import { getLanguagePath } from '@/lib/language'
import { getLocalizedPathname } from '@/lib/projectPaths'

interface Options
  extends Pick<IntroductionExperienceProps, 'lang' | 'replay' | 'onComplete'> {
  completed: RefObject<boolean>
  resolvePreferences: (save: boolean) => IntroductionPreferences
  commitPreferences: (choice: IntroductionPreferences, save: boolean) => void
  closeDialog: () => void
}

export default function useIntroductionCompletion({
  lang,
  replay,
  onComplete,
  completed,
  resolvePreferences,
  commitPreferences,
  closeDialog
}: Options) {
  const router = useRouter()

  return (save: boolean) => {
    if (completed.current) return
    completed.current = true
    const choice = resolvePreferences(save)
    if (save) markExperienceHintSeen()
    commitPreferences(choice, save)
    completeIntroduction()
    closeDialog()
    onComplete()
    const pathname = replay
      ? save && choice.lang !== lang
        ? getLocalizedPathname(replay.pathname, choice.lang)
        : replay.pathname
      : getLanguagePath(choice.lang)
    queueIntroductionReturn({
      pathname,
      scrollX: replay?.scrollX ?? 0,
      scrollY: replay?.scrollY ?? 0,
      trigger: replay?.trigger ?? null
    })
    if (window.location.pathname !== pathname)
      router.replace(
        `${pathname}${window.location.search}${replay ? window.location.hash : ''}`,
        { scroll: false }
      )
    else restoreIntroductionReturn(pathname)
  }
}
