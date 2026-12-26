'use client'

import Link from 'next/link'
import { addDays, clock, dayLabel } from '@/lib/booking'
import { focusRing } from '@/lib/interaction'
import { nextOpenDay, type Designer, type Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, Picture, useVisits } from '@/services/app/_components'

/** 화면 끝에서 끝까지 머릿결 하나. 왼쪽 아래에 이름, 오른쪽 아래에 오늘 디자이너 선택가 작게 선다. */
export function Hero({ salon, designers }: { salon: Salon; designers: Designer[] }) {
  const { text, image, mobileImage } = salon.hero
  return (
    <section id="salon-hero" className="relative -mt-15 flex min-h-[38svh] items-end overflow-hidden bg-[#170d09] text-[#e6e7e4] md:-mt-18 md:min-h-[53svh]">
      <Picture image={image} mobileImage={mobileImage} alt="" eager className="settle absolute inset-0 size-full bg-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgb(16_8_5/.72),rgb(16_8_5/.2)_42%,transparent_64%,rgb(16_8_5/.34))]" />
      <div className={cn(container, 'relative flex flex-col gap-3 pt-16 pb-4 md:flex-row md:items-end md:justify-between md:gap-8 md:pt-28 md:pb-8')}>
        <div>
          <h1 className="-ml-[0.03em] overflow-hidden pt-[0.06em] font-serif text-[min(44vw,17svh)] leading-[0.78] font-light tracking-[-0.02em] whitespace-nowrap md:text-[min(27vw,36svh)]">
            <span aria-hidden="true">{[...salon.name].map((letter, index) => <span key={index} className="letter" style={{ '--at': index } as React.CSSProperties}>{letter}</span>)}</span>
            <span className="sr-only">{salon.name} {salon.koreanName}</span>
          </h1>
          {text ? <p className="appear mt-4 max-w-md text-body text-pretty">{text}</p> : null}
          <a href="#styles" className={cn('mt-3 inline-flex min-h-11 items-center border border-current px-5 text-label font-medium hover:bg-background hover:text-foreground md:mt-6', focusRing)}>스타일별 예약 시간 보기</a>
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
  if (!calendar || !open) return <div className="h-20 md:h-40 md:w-64" />
  const { day, list } = open
  const when = day === calendar.now.day ? '오늘' : day === addDays(calendar.now.day, 1) ? '내일' : dayLabel(day)
  return (
    <section aria-label={`${when} 첫 예약 가능 시간`} className="appear shrink-0 md:w-64">
      <h2 className="text-label font-normal text-[#e6e7e4]/80">{when} 첫 예약 가능 시간 · 시술에 따라 다름</h2>
      <ul className="mt-1 grid grid-cols-4 gap-x-2 md:block">
        {list.map(({ designer, start }) => (
          <li key={designer.id} className="flex flex-col md:flex-row md:items-center md:justify-between">
            <Link href={`/reserve?designer=${designer.slug}&day=${day}`} className={cn('flex min-h-8 items-center text-label underline underline-offset-4 md:min-h-10 md:text-body', focusRing)}>{designer.name}</Link>
            <span className="text-caption tabular-nums md:text-label">{clock(start)}부터</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
