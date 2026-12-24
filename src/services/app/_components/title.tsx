import { cn } from '@/lib/utils'
import { latin } from './styles'

/** 큰 영어 이름과 작은 한국어 제목 한 쌍. 화면마다 같은 모양으로 시작한다. */
export function Title({ en, children, as: Tag = 'h2', className }: { en: string; children: React.ReactNode; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag className={cn('flex flex-wrap items-baseline gap-x-5 gap-y-1 md:gap-x-7', className)}>
      <span lang="en" aria-hidden="true" className={cn(latin, Tag === 'h1' ? 'text-[clamp(5.5rem,15vw,14rem)]' : 'text-[clamp(4.75rem,11vw,10.5rem)]')}>{en}</span>
      <span className="text-body font-medium text-balance">{children}</span>
    </Tag>
  )
}
