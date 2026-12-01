import { DjangoIcon, type AppIconProps } from '@/components/icons'
import { cn } from '@/lib/utils'

export const DjangorestWordmarkIcon = ({ className }: AppIconProps) => (
  <span
    aria-hidden="true"
    className={cn('grid size-7.5 shrink-0 place-items-center', className)}
  >
    <span className="flex flex-col items-center justify-center gap-px">
      <DjangoIcon
        aria-hidden="true"
        className="shrink-0"
        color="#808080"
        size={20}
      />
      <span className="text-[8px] font-extrabold leading-[8px] tracking-[0.06em] text-[#A30000]">
        REST
      </span>
    </span>
  </span>
)
