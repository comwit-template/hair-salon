'use client'

import { clockLabel, dayLabel } from '@/lib/booking'
import { LENGTHS, servicesLabel, spanLabel, won, workName } from '@/lib/salon'
import { Photo } from '@/services/app/_components'
import { NextButton, type BarProps } from './next-bar'

/** 넓은 화면의 옆칸. 고른 스타일, 디자이너, 시각을 차례로 채운다. */
export function Summary(props: BarProps) {
  const { work, designer, day, time } = props.draft
  if (!work) return null
  const who = time?.designer ?? designer
  const photo = work.style?.front ?? who?.photo
  return (
    <aside aria-label="고른 예약" className="hidden self-start lg:sticky lg:top-24 lg:block">
      {photo ? <Photo image={photo} alt="" sizes="320px" className="aspect-[4/5] w-full object-[50%_30%]" /> : null}
      <p className="mt-5 text-title-lg font-medium tracking-[-0.03em] text-balance">{workName(work)}</p>
      <dl className="mt-4 border-t border-foreground text-body">
        {[
          ['길이', LENGTHS[work.length]],
          ...(work.style ? [['시술', servicesLabel(work.services)]] : []),
          ['걸리는 시간', spanLabel(work.minutes)],
          ['디자이너', who ? who.name : '누구든 좋아요'],
          ['시각', day ? `${dayLabel(day)}${time ? ` ${clockLabel(time.start)}` : ''}` : '–'],
          ['가격', won(work.price)],
        ].map(([name, value]) => (
          <div key={name} className="flex justify-between gap-4 border-b border-border py-3"><dt className="shrink-0 text-muted-foreground">{name}</dt><dd className="text-right tabular-nums">{value}</dd></div>
        ))}
      </dl>
      <div className="mt-6"><NextButton {...props} /></div>
    </aside>
  )
}
