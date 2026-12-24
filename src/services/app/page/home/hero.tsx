'use client'

import Link from 'next/link'
import { addDays, clock, dayLabel } from '@/lib/booking'
import { focusRing } from '@/lib/interaction'
import { nextOpenDay, type Designer, type Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, Picture, useVisits } from '@/services/app/_components'

/** 화면 끝에서 끝까지 머릿결 하나. 왼쪽 아래에 이름, 오른쪽 아래에 오늘 예약되는 디자이너가 작게 선다. */
export function Hero({ salon, designers }: { salon: Salon; designers: Designer[] }) {
  const { text, image, mobileImage } = salon.hero
  return (
    <section className="relative -mt-15 h-[calc(100svh-3.5rem)] min-h-[34rem] overflow-hidden bg-[#170d09] text-[#e6e7e4] md:-mt-18 md:h-svh">
      <Picture image={image} mobileImage={mobileImage} alt="" eager className="settle absolute inset-0 size-full bg-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(16_8_5/.72),rgb(16_8_5/.2)_42%,transparent_64%,rgb(16_8_5/.34))]" />
      <div className={cn(container, 'absolute inset-x-0 bottom-0 flex flex-col gap-6 pb-6 md:pb-9 lg:flex-row lg:items-end lg:justify-between lg:gap-10')}>
        <div>
          <h1 className="-ml-[0.03em] overflow-hidden pt-[0.06em] font-serif text-[min(45vw,46svh)] leading-[0.78] font-light tracking-[-0.02em] whitespace-nowrap lg:text-[min(31vw,66svh)]">
            <span aria-hidden="true">{[...salon.name].map((letter, index) => <span key={index} className="letter" style={{ '--at': index } as React.CSSProperties}>{letter}</span>)}</span>
            <span className="sr-only">{salon.name} {salon.koreanName}</span>
          </h1>
          {text ? <p className="appear mt-4 max-w-md text-body text-pretty">{text}</p> : null}
        </div>
        <Today salon={salon} designers={designers} />
      </div>
    </section>
  )
}

/** 오늘 받을 수 있는 분과 가장 이른 시각. 오늘이 마감이나 휴무면 다음으로 가능한 날을 적는다. */
function Today({ salon, designers }: { salon: Salon; designers: Designer[] }) {
  const { calendar } = useVisits()
  const open = calendar ? nextOpenDay(salon, designers, calendar) : null
  if (!calendar || !open) return <div className="h-19 md:h-14 lg:h-40 lg:w-56" />
  const { day, list } = open
  const when = day === calendar.now.day ? '오늘' : day === addDays(calendar.now.day, 1) ? '내일' : dayLabel(day)
  return (
    <section aria-label={`${when} 예약되는 디자이너`} className="appear shrink-0 lg:w-56">
      <h2 className="text-label font-normal text-[#e6e7e4]/80">{when} 예약되는 디자이너</h2>
      <ul className="mt-1.5 grid grid-cols-2 gap-x-8 md:grid-cols-4 lg:block">
        {list.map(({ designer, start }) => (
          <li key={designer.id}>
            <Link href={`/reserve?designer=${designer.slug}&day=${day}`} className={cn('group flex min-h-9 items-center justify-between gap-6 text-body', focusRing)}>
              <span className="underline-offset-[6px] group-hover:underline">{designer.name}</span>
              <span className="text-label tabular-nums">{clock(start)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
