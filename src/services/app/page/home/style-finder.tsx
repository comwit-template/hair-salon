'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import type { Designer, Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, LengthTabs, Photo, StyleBooking, textLink, Title, type LengthPick } from '@/services/app/_components'

/** 스타일 사진을 고르면 그 머리를 하는 디자이너, 걸리는 시간, 그 시간이 통째로 비는 시각이 바로 옆에 나온다. */
export function StyleFinder({ salon, designers }: { salon: Salon; designers: Designer[] }) {
  const [length, setLength] = useState<LengthPick>('all')
  const [id, setId] = useState(salon.styles[0].id)
  const shown = salon.styles.filter((style) => length === 'all' || style.length === length)
  const picked = salon.styles.find((style) => style.id === id) ?? salon.styles[0]
  function narrow(next: LengthPick) {
    setLength(next)
    const first = salon.styles.find((style) => next === 'all' || style.length === next)
    if (first && next !== 'all' && picked.length !== next) setId(first.id)
  }
  return (
    <section id="styles" className="scroll-mt-15 pt-20 md:scroll-mt-18 md:pt-36">
      <div className={container}>
        <Title en="Styles">머리를 고르면 할 수 있는 사람과 시간이 나와요</Title>
        <LengthTabs all value={length} onChange={narrow} className="mt-6 md:mt-10" />
      </div>
      <ul role="radiogroup" aria-label="스타일" className="no-scrollbar mt-3 flex overflow-x-auto">
        {shown.map((style) => {
          const on = style.id === picked.id
          return (
            <li key={style.id} className="w-[21vw] shrink-0 md:w-[max(8.333%,6.5rem)]">
              <Button type="button" variant="plain" size="none" role="radio" aria-checked={on} aria-label={style.name} onClick={() => setId(style.id)} className="block w-full rounded-none">
                <Photo image={style.front} alt="" sizes="(min-width: 768px) 9vw, 21vw" className={cn('aspect-[4/5] w-full transition-opacity duration-base', on ? '' : 'opacity-50 hover:opacity-85')} />
              </Button>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 grid md:mt-5 lg:grid-cols-[2fr_1fr]">
        <div key={picked.id} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto animate-in fade-in-0 duration-500 md:grid md:grid-cols-2 md:overflow-hidden">
          <Photo image={picked.front} alt={`${picked.name} 앞모습`} sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 86vw" className="aspect-[4/5] w-[86vw] shrink-0 snap-start md:size-full" />
          <Photo image={picked.side} alt={`${picked.name} 옆모습`} sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 86vw" className="aspect-[4/5] w-[86vw] shrink-0 snap-end md:size-full" />
        </div>
        <div aria-live="polite" className="px-5 pt-6 md:px-8 lg:pt-3">
          <h3 className="text-[1.75rem] leading-tight font-medium tracking-[-0.035em] md:text-[2.125rem]">{picked.name}</h3>
          <p className="mt-2 mb-6 text-body text-pretty text-soft-foreground">{picked.line}</p>
          <StyleBooking salon={salon} designers={designers} style={picked} />
          <Link href="/styles" className={cn(textLink, 'mt-3')}>스타일 모두 보기</Link>
        </div>
      </div>
    </section>
  )
}
