'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Chip } from '@/lib/components/ui/chip'
import { focusRing } from '@/lib/interaction'
import { KINDS, styleWork, type Kind, type Salon, type Style } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, LengthTabs, StyleTile, Title, type LengthPick } from '@/services/app/_components'
import { useSalon } from '@/services/app/state/salon'

/** 커트만으로 되는 스타일과 펌, 컬러가 들어가는 스타일로 나눈다. */
function kindsOf(salon: Salon, style: Style): Kind[] {
  const kinds = [...new Set(styleWork(salon, style).services.map(({ kind }) => kind))]
  return kinds.length > 1 ? kinds.filter((kind) => kind !== 'cut') : kinds
}

export default function Styles() {
  const view = useSalon((state) => ({ view: state.view.suspend() })).view.data
  const [length, setLength] = useState<LengthPick>('all')
  const [kind, setKind] = useState<Kind | null>(null)
  if (!view) return null
  const { salon } = view
  const kinds = (Object.keys(KINDS) as Kind[]).filter((item) => salon.styles.some((style) => kindsOf(salon, style).includes(item)))
  const shown = salon.styles.filter((style) => (length === 'all' || style.length === length) && (!kind || kindsOf(salon, style).includes(kind)))
  return (
    <div className="pt-6 pb-24 md:pt-12 md:pb-40">
      <div className={container}>
        <Title as="h1" en="Styles">스타일</Title>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-2 md:mt-10">
          <LengthTabs all value={length} onChange={setLength} />
          <div role="group" aria-label="시술" className="flex gap-1.5">
            {kinds.map((item) => (
              <Chip key={item} variant={kind === item ? 'solid' : 'outline'} aria-pressed={kind === item} data-on={kind === item} onClick={() => setKind(kind === item ? null : item)} className="h-10 px-4 text-label data-[on=true]:bg-foreground data-[on=true]:text-background">
                {item === 'cut' ? '커트만' : KINDS[item]}
              </Chip>
            ))}
          </div>
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-y-7 md:mt-7 md:grid-cols-3 md:gap-y-12 lg:grid-cols-4">
        {shown.map((style, index) => (
          <li key={style.id}>
            <Link href={`/styles/${style.id}`} className={cn('block', focusRing)}><StyleTile salon={salon} style={style} eager={index < 4} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" /></Link>
          </li>
        ))}
      </ul>
      {shown.length ? null : <p className={cn(container, 'pt-10 text-body text-muted-foreground')}>해당 조건에 맞는 스타일이 없습니다. 길이나 시술을 바꿔 보세요.</p>}
    </div>
  )
}
