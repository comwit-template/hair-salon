'use client'

import Link from 'next/link'
import { addDays, clock, dayLabel, type Day } from '@/lib/booking'
import { Skeleton } from '@/lib/components/ui/skeleton'
import { focusRing } from '@/lib/interaction'
import { designersFor, openings, servicesLabel, spanLabel, styleWork, won, type Designer, type Salon, type Style } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { Face } from './face'
import { useVisits } from './use-visits'

const dayWord = (day: Day, today: Day) => (day === today ? '오늘' : day === addDays(today, 1) ? `내일, ${dayLabel(day)}` : dayLabel(day))

/**
 * 스타일 하나로 예약하기. 걸리는 시간과 값, 그 스타일을 하는 디자이너, 그 시간이 통째로 비는 가장 가까운 시각을 보여 준다.
 * 시각을 누르면 예약자를 적는 단계로 바로 간다.
 */
export function StyleBooking({ salon, designers, style }: { salon: Salon; designers: Designer[]; style: Style }) {
  const { calendar, failed } = useVisits()
  const work = styleWork(salon, style)
  const able = designersFor(designers, { work, designer: null })
  const open = calendar ? openings(salon, designers, calendar, work) : null
  return (
    <div>
      <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-t border-foreground pt-3.5 text-body tabular-nums">
        <dt className="text-soft-foreground">{servicesLabel(work.services)}</dt>
        <dd className="text-right font-medium">{won(work.price)}</dd>
        <dt className="text-soft-foreground">걸리는 시간</dt>
        <dd className="text-right font-medium">{spanLabel(work.minutes)}</dd>
      </dl>
      <ul className="mt-5 border-t border-border">
        {able.map((designer) => {
          const found = open?.find((item) => item.designer.id === designer.id)
          const start = `/reserve?style=${style.id}&designer=${designer.slug}`
          return (
            <li key={designer.id} className="grid grid-cols-[3.25rem_1fr] gap-4 border-b border-border py-3.5">
              <Link href={`/designers#${designer.slug}`} aria-label={`${designer.name} 소개`} className={cn('self-start', focusRing)}>
                <Face image={designer.photo} className="aspect-[3/4] w-full" />
              </Link>
              <div className="min-w-0">
                <p className="flex items-baseline justify-between gap-3">
                  <span className="text-body font-medium">{designer.name}</span>
                  <span className="text-label text-muted-foreground">{found && calendar ? dayWord(found.day, calendar.now.day) : ''}</span>
                </p>
                {open === null && !failed ? <Skeleton className="mt-2 h-9 w-full" /> : null}
                {found ? (
                  <ul className="mt-2 grid grid-cols-[1fr_1fr_1fr_auto] gap-1.5" aria-label={`${designer.name}, 가장 가까운 시각`}>
                    {found.starts.slice(0, 3).map((time) => (
                      <li key={time}>
                        <Link href={`${start}&day=${found.day}&at=${clock(time)}&step=person`} className={cn('flex h-10 items-center justify-center border border-border-strong text-label tabular-nums transition-colors hover:border-foreground hover:bg-foreground hover:text-background', focusRing)}>{clock(time)}</Link>
                      </li>
                    ))}
                    <li className="col-start-4">
                      <Link href={`${start}&day=${found.day}&step=time`} aria-label={`${designer.name}의 다른 날과 시각`} className={cn('flex h-10 items-center pl-2.5 text-label text-soft-foreground underline decoration-border-strong underline-offset-4 hover:decoration-current', focusRing)}>더 보기</Link>
                    </li>
                  </ul>
                ) : open ? <p className="mt-2 text-label text-muted-foreground">두 달 안에는 비는 시각이 없어요.</p> : null}
              </div>
            </li>
          )
        })}
      </ul>
      {failed ? <p role="alert" className="mt-4 text-label text-destructive">{failed}</p> : null}
      {able.length ? null : <p className="py-4 text-label text-muted-foreground">지금 이 스타일을 맡는 디자이너가 없어요. 전화로 물어봐 주세요.</p>}
    </div>
  )
}
