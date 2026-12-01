import type { Lang } from '@/app/types'
import type { SkillName } from './data'
import { skillGroups } from './data'
import { SkillsGroup } from './SkillsGroup'
import type { SkillItem } from './types'

export const SkillGroups = ({
  lang,
  icons
}: {
  lang: Lang
  icons?: Partial<Record<SkillName, SkillItem['icon']>>
}) => (
  <div className="flex flex-col gap-5">
    {skillGroups.map(group => (
      <SkillsGroup
        key={group.key}
        label={group.labels[lang]}
        skills={group.names.map(name => ({ name, icon: icons?.[name] }))}
      />
    ))}
  </div>
)
