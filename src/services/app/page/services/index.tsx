'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/lib/components/ui/button'
import { LENGTHS, servicesLabel, spanLabel, won, workOf, type Length } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, Picture, ServicePicker, Title } from '@/services/app/_components'
import { useSalon } from '@/services/app/state/salon'

/** 길이를 고르면 가격표가 바뀌고, 줄을 누르면 시간과 값을 더해 준다. 그대로 예약으로 넘어간다. */
export default function Services() {
  const view = useSalon((state) => ({ view: state.view.suspend() })).view.data
  const [pick, setPick] = useState<{ length: Length; ids: string[] }>({ length: 'medium', ids: [] })
  if (!view) return null
  const { salon } = view
  const work = workOf(salon, { styleId: null, length: pick.length, serviceIds: pick.ids })
  const href = `/reserve?length=${pick.length}&services=${pick.ids.join(',')}&step=time`
  return (
    <div>
      <div className="relative -mt-15 overflow-hidden md:-mt-18">
        <Picture image={salon.priceImage} mobileImage={salon.priceMobileImage} alt="" eager className="aspect-[4/5] w-full md:aspect-[2/1]" />
        <Title as="h1" en="Price" className={cn(container, 'absolute inset-x-0 bottom-0 pb-6 max-md:flex-col max-md:items-start md:pb-10')}>시술과 가격</Title>
      </div>
      <div className={cn(container, 'grid gap-10 pt-6 pb-20 md:pt-14 md:pb-32 lg:grid-cols-[1fr_20rem] lg:gap-24')}>
        <ServicePicker salon={salon} value={pick} onChange={setPick} />
        <aside aria-label="고른 시술" aria-live="polite" className="hidden self-start lg:sticky lg:top-28 lg:block">
          {work ? (
            <>
              <h2 className="text-title-lg font-medium tracking-[-0.03em] text-balance">{servicesLabel(work.services)}</h2>
              <dl className="mt-4 border-t border-foreground text-body tabular-nums">
                {[['길이', LENGTHS[work.length]], ['걸리는 시간', spanLabel(work.minutes)], ['가격', won(work.price)]].map(([name, value]) => (
                  <div key={name} className="flex justify-between border-b border-border py-3"><dt className="text-muted-foreground">{name}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <Button asChild className="mt-6 h-13 w-full text-body font-medium"><Link href={href}>시각 고르기</Link></Button>
            </>
          ) : (
            <p className="border-t border-foreground pt-4 text-body text-pretty text-soft-foreground">함께 할 시술을 누르면 시간과 값을 더해 드려요. 그만큼 이어서 비는 시각을 바로 찾을 수 있어요.</p>
          )}
        </aside>
      </div>
      {work ? (
        <div className="sticky bottom-[calc(3.5rem+env(safe-area-inset-bottom))] z-sticky flex items-center gap-4 border-t border-foreground bg-background px-5 py-3 md:bottom-0 md:px-8 lg:hidden">
          <p className="min-w-0 flex-1 leading-snug tabular-nums">
            <span className="block truncate text-label font-medium">{servicesLabel(work.services)}</span>
            <span className="block text-label text-muted-foreground">{spanLabel(work.minutes)}, {won(work.price)}</span>
          </p>
          <Button asChild className="h-12 shrink-0 px-6 text-body font-medium"><Link href={href}>시각 고르기</Link></Button>
        </div>
      ) : null}
    </div>
  )
}
