'use client'

import type { ReactNode } from 'react'
import type { Lang } from '@/app/types'
import { createLazyOnVisible } from '@/components/cv/LazyOnVisible'
import { SkillGroups } from './SkillsGroups'

export const LazySkillGroups = createLazyOnVisible<{
  fallback: ReactNode
  lang: Lang
}>(
  () =>
    import('./utils').then(({ skillIcons }) => ({
      default: ({ lang }) => <SkillGroups lang={lang} icons={skillIcons} />
    })),
  props => props.fallback
)
