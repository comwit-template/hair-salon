'use client'

import { clockLabel, dayLabel, type Day } from '@/lib/booking'
import { LENGTHS, servicesLabel, spanLabel, won, type Designer, type Question, type Work } from '@/lib/salon'
import { sampleSite } from '@/lib/site-mode'
import { pageTitle } from '@/services/app/_components'
import type { Person } from './person-step'

export function ConfirmStep({ visit, person, questions }: { visit: { work: Work; designer: Designer; day: Day; start: number }; person: Person; questions: Question[] }) {
  const { work, designer, day, start } = visit
  const rows = [
    ...(work.style ? [['스타일', work.style.name]] : []),
    ['시술', `${LENGTHS[work.length]}, ${servicesLabel(work.services)}`],
    ['소요 시간', spanLabel(work.minutes)],
    ['디자이너', `${designer.name} ${designer.role}`],
    ['예약 시간', `${dayLabel(day)} ${clockLabel(start)}`],
    ['가격', won(work.price)],
    ['예약자', [person.name, person.phone].filter(Boolean).join(' · ')],
    ...questions.flatMap(({ id, label }) => (person.answers[id] ? [[label, person.answers[id]]] : [])),
    ...(person.memo.trim() ? [['미리 하고 싶은 말', person.memo]] : []),
  ]
  return (
    <>
      <h1 className={pageTitle}>예약 내용 확인</h1>
      {sampleSite ? <p className="mt-4 bg-primary-surface px-4 py-3 text-label text-primary-surface-foreground">이 브라우저에만 체험 내역을 저장합니다. 매장에 전송하지 않으며 실제 예약이나 결제는 없습니다.</p> : null}
      <dl className="mt-7 border-t border-foreground">
        {rows.map(([name, value]) => (
          <div key={name} className="grid gap-0.5 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="text-label text-muted-foreground">{name}</dt>
            <dd className="text-body whitespace-pre-line tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-xl text-body text-pretty text-soft-foreground">
        {sampleSite ? null : '예약 확정 여부는 매장에서 전화나 문자로 안내합니다. '}
        머리숱이나 모발 상태에 따라 비용이 달라지면 시술 전에 안내합니다. 결제는 시술 후 매장에서 받습니다.
      </p>
    </>
  )
}
