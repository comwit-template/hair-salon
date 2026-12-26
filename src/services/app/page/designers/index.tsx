'use client'

import Link from 'next/link'
import { clock, WEEKDAYS, weekday, workSpans, type Day } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { weekRates, type Designer, type Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, Photo, sectionTitle, Title } from '@/services/app/_components'
import { useSalon } from '@/services/app/state/salon'

export default function Designers() {
  const view = useSalon((state) => ({ view: state.view.suspend() })).view.data
  if (!view) return null
  const { salon, designers } = view
  return (
    <div className="pt-6 pb-24 md:pt-12 md:pb-40">
      <Title as="h1" en="Designers" className={container}>디자이너</Title>
      <div className="mt-7 space-y-16 md:mt-12 md:space-y-0">
        {designers.map((designer, index) => <DesignerPart key={designer.id} salon={salon} designer={designer} eager={index === 0} />)}
      </div>
      <Timetable salon={salon} designers={designers} />
    </div>
  )
}

/** 왼쪽에 화면 끝까지 붙은 사진, 오른쪽에 소개와 잘하는 스타일. 스타일을 누르면 그 디자이너로 시각을 고른다. */
function DesignerPart({ salon, designer, eager }: { salon: Salon; designer: Designer; eager: boolean }) {
  const styles = designer.styleIds.flatMap((id) => salon.styles.find((style) => style.id === id) ?? [])
  return (
    <section id={designer.slug} className="grid scroll-mt-15 md:scroll-mt-18 md:grid-cols-[min(32vw,25rem)_1fr] md:pb-12">
      <Photo image={designer.photo} alt={`${designer.name} ${designer.role}`} eager={eager} sizes="(min-width: 768px) 32vw, 128px" className="ml-5 aspect-[3/4] w-28 md:ml-0 md:w-full" />
      <div className="flex min-w-0 flex-col px-5 pt-6 md:justify-between md:px-8 md:pt-0 md:pb-14">
        <div>
          <h2 className="flex items-baseline gap-3 text-[2rem] leading-tight font-medium tracking-[-0.04em] md:text-[3.25rem]">{designer.name}<span className="text-body font-normal tracking-normal text-muted-foreground">{designer.role}</span></h2>
          <p className="mt-3 text-title-md font-normal text-soft-foreground">{designer.line}</p>
          <p className="mt-5 max-w-lg text-body text-pretty">{designer.intro}</p>
          <p className="mt-4 text-label text-muted-foreground">{salon.services.filter(({ id }) => designer.serviceIds.includes(id)).map(({ name }) => name).join(' · ')}</p>
          <Button asChild className="mt-7 h-12 px-7 text-body font-medium"><Link href={`/reserve?designer=${designer.slug}`}>{designer.name} 시술 선택</Link></Button>
        </div>
        {styles.length ? (
          <div className="mt-9">
            <h3 className="text-label text-muted-foreground">담당 스타일</h3>
            <ul className="no-scrollbar -mx-5 mt-3 flex overflow-x-auto px-5 md:-mr-8 md:ml-0 md:px-0">
              {styles.map((style) => (
                <li key={style.id} className="w-32 shrink-0 md:w-36">
                  <Link href={`/reserve?style=${style.id}&designer=${designer.slug}`} className={cn('group block', focusRing)}>
                    <Photo image={style.front} alt="" sizes="144px" className="aspect-[4/5] w-full" />
                    <span className="mt-2 block pr-2 text-label underline-offset-4 group-hover:underline">{style.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

/** 디자이너마다의 한 주. 살롱이 쉬는 요일은 이미 뺀 시간이다. */
function Timetable({ salon, designers }: { salon: Salon; designers: Designer[] }) {
  // 2028-01-03 은 월요일이다. 공휴일을 빼고 요일의 시간만 보려고 정해 둔 한 주를 쓴다.
  const week: Day[] = Array.from({ length: 7 }, (_, index) => `2028-01-0${index + 3}`)
  const hours = { ...salon.hours, closures: [] }
  return (
    <section className={cn(container, 'pt-20 md:pt-36')}>
      <h2 className={sectionTitle}>디자이너별 근무 시간</h2>
      <div className="-mx-5 mt-5 overflow-x-auto px-5 md:mx-0 md:mt-7 md:px-0">
        <table className="w-full min-w-[43rem] table-fixed border-t border-foreground text-body tabular-nums">
          <thead>
            <tr className="border-b border-border text-label text-muted-foreground">
              <th scope="col" className="sticky left-0 z-raised w-20 bg-background py-3 text-left font-normal">디자이너</th>
              {week.map((day) => <th key={day} scope="col" className="py-3 text-left font-normal">{WEEKDAYS[weekday(day)]}</th>)}
            </tr>
          </thead>
          <tbody>
            {designers.map((designer) => (
              <tr key={designer.id} className="border-b border-border align-top">
                <th scope="row" className="sticky left-0 z-raised bg-background py-4 text-left font-medium">{designer.name}</th>
                {week.map((day) => {
                  const spans = workSpans(hours, weekRates(designer.week), day)
                  return (
                    <td key={day} className="py-4 text-label leading-6 text-soft-foreground">
                      {spans.length ? spans.map(([from, to]) => <span key={from} className="block whitespace-nowrap">{clock(from)}–{clock(to)}</span>) : <span className="text-muted-foreground">휴무</span>}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
