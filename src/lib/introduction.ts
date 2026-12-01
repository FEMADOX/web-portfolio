import { SUPPORTED_LANGUAGES } from '@/app/constants'
import { isLang } from './language'

export const INTRODUCTION_STORAGE_KEY = 'portfolio-introduction-v1'
export const EXPERIENCE_HINT_STORAGE_KEY = 'portfolio-experience-hint-v1'
export const EXPERIENCE_HINT_DELAY = 3 * 60 * 1000

let experienceHintSeenInMemory = false

export function hasSeenExperienceHint() {
  if (experienceHintSeenInMemory) return true
  for (const storage of ['localStorage', 'sessionStorage'] as const) {
    try {
      if (window[storage].getItem(EXPERIENCE_HINT_STORAGE_KEY) === 'seen')
        return true
    } catch {
      // Try the next available browser storage.
    }
  }
  return false
}

export function markExperienceHintSeen() {
  experienceHintSeenInMemory = true
  for (const storage of ['localStorage', 'sessionStorage'] as const) {
    try {
      window[storage].setItem(EXPERIENCE_HINT_STORAGE_KEY, 'seen')
    } catch {
      // The in-memory flag also survives client navigation.
    }
  }
}

export function isExperienceHintEligible(pathname: string, visible: boolean, introClosed: boolean, modalOpen: boolean) {
  return visible && introClosed && !modalOpen && isIntroductionRoute(pathname, '')
}

// Keep direct project links and chapter/section bookmarks immediately usable.
export function isIntroductionRoute(pathname: string, hash: string) {
  const segments = pathname.split('/').filter(Boolean)
  return !hash && (segments.length === 0 || (segments.length === 1 && isLang(segments[0])))
}

// A presentation choice is known before the first body paint, without cookies
// or request-time rendering. The real introduction is already in the HTML.
export const introductionPreferenceScript = `(()=>{const parts=location.pathname.split('/').filter(Boolean);if(location.hash||!(parts.length===0||(parts.length===1&&${JSON.stringify(SUPPORTED_LANGUAGES)}.includes(parts[0]))))return;let seen=false;try{seen=localStorage.getItem('${INTRODUCTION_STORAGE_KEY}')==='seen'}catch{}try{seen=seen||sessionStorage.getItem('${INTRODUCTION_STORAGE_KEY}')==='seen'}catch{}if(!seen){const root=document.documentElement;root.dataset.introduction='pending';root.dataset.introductionScene='identity'}})()`

// Used only in browser effects/events, never as shared server-rendering state.
let completedInMemory = false

const RETURN_POSITION_KEY = 'portfolio-introduction-return-position'

type IntroductionReturnPosition = {
  pathname: string
  scrollX: number
  scrollY: number
  focusSettings: boolean
}

let pendingReturn: (IntroductionReturnPosition & { trigger?: HTMLElement | null }) | null = null

export function queueIntroductionReturn({ trigger, ...position }: Omit<IntroductionReturnPosition, 'focusSettings'> & { trigger: HTMLElement | null }) {
  const target = { ...position, focusSettings: trigger !== null }
  const changesPath = window.location.pathname !== target.pathname
  pendingReturn = { ...target, trigger: changesPath ? null : trigger }
  if (changesPath) {
    // Carry the position across a document load when the root layout changes.
    try {
      window.sessionStorage.setItem(RETURN_POSITION_KEY, JSON.stringify(target))
    } catch {
      // The localized page remains available when storage is blocked.
    }
  }
}

export function restoreIntroductionReturn(pathname: string, shell?: HTMLElement) {
  let target = pendingReturn
  try {
    const saved = window.sessionStorage.getItem(RETURN_POSITION_KEY)
    if (saved) {
      const position = JSON.parse(saved) as IntroductionReturnPosition
      if (position.pathname === pathname) {
        target ??= position
      }
    }
  } catch {
    // Use the in-memory position when browser storage is unavailable.
  }
  if (!target || target.pathname !== pathname) return
  const { scrollX, scrollY, focusSettings, trigger } = target
  // Wait for the restored content-visibility subtree and localized route to commit.
  requestAnimationFrame(() => requestAnimationFrame(() => {
    if (window.location.pathname !== pathname || (shell && !shell.isConnected)) return
    const scope = shell ?? document.querySelector('[data-portfolio-content]')
    const focus = focusSettings
      ? trigger?.isConnected && trigger.getClientRects().length > 0
        ? trigger
        : Array.from(scope?.querySelectorAll<HTMLElement>('[data-introduction-replay]:not(:disabled)') ?? []).find(button => button.getClientRects().length > 0)
      : scope?.querySelector<HTMLElement>('main')
    if (focus) {
      if (!focusSettings && !focus.hasAttribute('tabindex')) focus.tabIndex = -1
      window.scrollTo({ left: scrollX, top: scrollY, behavior: 'instant' })
      focus.focus({ preventScroll: true })
      if (document.activeElement === focus) {
        pendingReturn = null
        try {
          window.sessionStorage.removeItem(RETURN_POSITION_KEY)
        } catch {
          // The in-memory position has already been consumed.
        }
      }
    }
  }))
}

export function hasCompletedIntroduction() {
  if (completedInMemory) return true
  try {
    if (localStorage.getItem(INTRODUCTION_STORAGE_KEY) === 'seen') return true
  } catch {
    // Session storage can still work when persistent storage is blocked.
  }
  try {
    return sessionStorage.getItem(INTRODUCTION_STORAGE_KEY) === 'seen'
  } catch {
    return false
  }
}

export function completeIntroduction() {
  completedInMemory = true
  try {
    localStorage.setItem(INTRODUCTION_STORAGE_KEY, 'seen')
  } catch {
    // Keep the current visit usable even without persistent storage.
  }
  try {
    sessionStorage.setItem(INTRODUCTION_STORAGE_KEY, 'seen')
  } catch {
    // The in-memory flag still survives client navigation.
  }
}
