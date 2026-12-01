'use client'

import { X } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { Lang } from '@/app/types'
import { useIntroductionStage } from '@/contexts/IntroductionContext'
import {
  EXPERIENCE_HINT_DELAY,
  hasSeenExperienceHint,
  isExperienceHintEligible,
  isIntroductionRoute,
  markExperienceHintSeen
} from '@/lib/introduction'
import { introCopy } from './copy'

const modalSelector =
  'dialog[open], [role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"], [aria-modal="true"]'
const modalNodeSelector =
  'dialog, [role="dialog"], [role="alertdialog"], [aria-modal]'

type Anchor = {
  left: number
  top: number
  arrow: number
  above: boolean
  button: HTMLElement
}

export default function ExperienceHint({ lang }: { lang: Lang }) {
  const pathname = usePathname()
  const { stage, replayRequest } = useIntroductionStage()
  const [anchor, setAnchor] = useState<Anchor | null>(null)
  const [dismissed, setDismissed] = useState(false)
  const copy = introCopy[lang]

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    let displayed = false
    setAnchor(null)
    if (
      dismissed ||
      !isIntroductionRoute(pathname, '') ||
      hasSeenExperienceHint()
    )
      return

    const eligible = () =>
      !window.location.hash &&
      isExperienceHintEligible(
        pathname,
        document.visibilityState === 'visible',
        stage === 'closed' &&
          !replayRequest &&
          !document.documentElement.dataset.introduction,
        document.querySelector(modalSelector) !== null
      )
    const position = () => {
      const button = Array.from(
        document.querySelectorAll<HTMLElement>('[data-introduction-replay]')
      ).find(element => element.getClientRects().length > 0)
      if (!button) return false
      const rect = button.getBoundingClientRect()
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) return false
      const width = Math.min(320, window.innerWidth - 32)
      const center = rect.left + rect.width / 2
      const left = Math.max(
        16,
        Math.min(center - width / 2, window.innerWidth - width - 16)
      )
      const above = rect.top > 180
      setAnchor({
        left,
        top: above ? rect.top - 12 : rect.bottom + 12,
        arrow: Math.max(12, Math.min(center - left, width - 12)),
        above,
        button
      })
      return true
    }
    const reset = () => {
      clearTimeout(timer)
      if (!eligible()) {
        displayed = false
        setAnchor(null)
        return
      }
      // Once shown, ordinary activity keeps the tip available until dismissal.
      if (displayed || hasSeenExperienceHint()) return
      timer = setTimeout(() => {
        if (!eligible() || hasSeenExperienceHint() || !position()) return
        displayed = true
        markExperienceHintSeen()
      }, EXPERIENCE_HINT_DELAY)
    }
    const onScroll = () => {
      if (displayed && eligible()) position()
      reset()
    }
    const observer = new MutationObserver(records => {
      const modalChanged = records.some(record =>
        record.type === 'attributes'
          ? record.target === document.documentElement ||
            (record.target instanceof Element &&
              record.target.matches(modalNodeSelector))
          : [...record.addedNodes, ...record.removedNodes].some(
              node =>
                node instanceof Element &&
                (node.matches(modalNodeSelector) ||
                  node.querySelector(modalNodeSelector))
            )
      )
      if (modalChanged) reset()
    })
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['open', 'data-state', 'aria-modal', 'data-introduction']
    })
    const activity = [
      'pointermove',
      'pointerdown',
      'keydown',
      'wheel',
      'touchstart',
      'touchmove'
    ] as const
    for (const event of activity)
      window.addEventListener(event, reset, { passive: true })
    window.addEventListener('scroll', onScroll, {
      passive: true,
      capture: true
    })
    window.addEventListener('resize', onScroll)
    window.addEventListener('hashchange', reset)
    document.addEventListener('visibilitychange', reset)
    reset()
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      for (const event of activity) window.removeEventListener(event, reset)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('hashchange', reset)
      document.removeEventListener('visibilitychange', reset)
    }
  }, [dismissed, pathname, stage, replayRequest])

  if (!anchor || dismissed) return null
  return (
    <aside
      data-experience-hint
      aria-label={copy.configure}
      onKeyDown={event => {
        if (event.key !== 'Escape') return
        event.stopPropagation()
        anchor.button.focus({ preventScroll: true })
        setDismissed(true)
      }}
      className="fixed z-60 w-[min(20rem,calc(100vw-2rem))] border-2 border-foreground bg-card p-4 text-foreground shadow-normal"
      style={{
        left: anchor.left,
        top: anchor.top,
        transform: anchor.above ? 'translateY(-100%)' : undefined
      }}
    >
      <span
        aria-hidden="true"
        className="absolute size-3 rotate-45 border-foreground bg-card"
        style={{
          left: anchor.arrow - 6,
          ...(anchor.above
            ? { bottom: -8, borderBottomWidth: 2, borderRightWidth: 2 }
            : { top: -8, borderTopWidth: 2, borderLeftWidth: 2 })
        }}
      />
      <div className="flex items-start gap-2">
        <p role="status" className="text-sm leading-relaxed">
          {copy.hint}
        </p>
        <button
          type="button"
          aria-label={copy.dismissHint}
          onClick={event => {
            if (event.detail === 0) anchor.button.focus({ preventScroll: true })
            setDismissed(true)
          }}
          className="-mr-2 -mt-2 flex size-11 shrink-0 items-center justify-center hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>
    </aside>
  )
}
