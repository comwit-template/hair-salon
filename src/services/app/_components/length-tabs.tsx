'use client'

import { Button } from '@/lib/components/ui/button'
import { LENGTHS, type Length } from '@/lib/salon'
import { cn } from '@/lib/utils'

export type LengthPick = Length | 'all'

/** 머리 길이 고르기. 스타일 목록에서는 '전체'까지, 시술에서는 길이 하나를 꼭 고른다. */
export function LengthTabs<T extends LengthPick>({ value, all, onChange, className }: { value: T; all?: boolean; onChange(value: T): void; className?: string }) {
  const tabs = [...(all ? [['all', '전체']] : []), ...Object.entries(LENGTHS)] as [T, string][]
  return (
    <div role="radiogroup" aria-label="머리 길이" className={cn('no-scrollbar flex gap-5 overflow-x-auto md:gap-7', className)}>
      {tabs.map(([id, label]) => {
        const on = id === value
        return (
          <Button key={id} type="button" variant="plain" size="none" role="radio" aria-checked={on} onClick={() => onChange(id)} className={cn('h-11 shrink-0 rounded-none border-b text-body', on ? 'border-foreground font-medium' : 'border-transparent font-normal text-muted-foreground hover:text-foreground')}>
            {label}
          </Button>
        )
      })}
    </div>
  )
}
