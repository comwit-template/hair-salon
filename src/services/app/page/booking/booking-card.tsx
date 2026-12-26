'use client'

import Link from 'next/link'
import { clockLabel, dayLabel } from '@/lib/booking'
import { Button } from '@/lib/components/ui/button'
import { spanLabel, won, type Booking, type Designer, type Salon } from '@/lib/salon'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo } from '@/services/app/_components'
import { useBooking } from '@/services/app/state/booking'

const HEADS: Record<Booking['status'], { title: string; text: string }> = {
  requested: { title: '예약 신청 접수', text: '아직 확정 전입니다. 매장에서 일정을 확인한 뒤 전화나 문자로 안내합니다.' },
  confirmed: { title: '예약 확정', text: '평소처럼 머리를 말리고 방문해 주세요.' },
  cancelled: { title: '예약 취소 완료', text: '다른 날짜로 다시 신청할 수 있습니다.' },
  done: { title: '시술 완료', text: '시술 관련 문의는 매장으로 전화해 주세요.' },
}

export function BookingCard({ booking: item, salon, designer }: { booking: Booking; salon: Salon; designer?: Designer }) {
  const booking = useBooking((state) => ({ busy: state.busy, actions: state.actions }))
  const head = sampleSite
    ? { title: item.status === 'cancelled' ? '예약 체험 취소' : '예약 체험 내역', text: '이 브라우저에만 저장한 내역입니다. 매장에 전송하지 않았으며 실제 예약이나 결제는 없습니다.' }
    : HEADS[item.status]
  const live = item.status === 'requested' || item.status === 'confirmed'
  const rows = [
    ['예약번호', item.code],
    ...(item.style ? [['스타일', item.style]] : []),
    ['시술', `${item.length}, ${item.services.join(' + ')}`],
    ['소요 시간', spanLabel(item.minutes)],
    ['디자이너', item.designerName],
    ['가격', won(item.price)],
    ['예약자', `${item.name} · ${item.phone}`],
    ...item.answers.map(({ label, value }) => [label, value]),
    ...(item.memo ? [['요청 사항', item.memo]] : []),
    ['오시는 곳', salon.location.address],
  ]
  return (
    <div className={cn(container, 'grid gap-10 pt-8 pb-24 md:pt-16 md:pb-36 lg:grid-cols-[1fr_24rem] lg:gap-20')}>
      <div>
        <h1 className={pageTitle}>{head.title}</h1>
        <p className="mt-2 text-body text-soft-foreground">{head.text}</p>
        <p className={cn('mt-8 text-[1.5rem] leading-snug font-medium tracking-[-0.035em] tabular-nums md:text-[2.5rem]', item.status === 'cancelled' && 'text-muted-foreground line-through decoration-1')}>{dayLabel(item.day)}<br />{clockLabel(item.start)}</p>
        <dl className="mt-7 border-t border-foreground">
          {rows.map(([name, value]) => (
            <div key={name} className="grid gap-0.5 border-b border-border py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <dt className="text-label text-muted-foreground">{name}</dt>
              <dd className={cn('text-body whitespace-pre-line', name === '예약번호' && 'font-medium tracking-wider')}>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button type="button" variant="outline" className="h-12 px-5" onClick={() => booking.actions.show(null)}>다른 예약 찾기</Button>
          {item.status === 'requested' ? (
            <Button type="button" variant="ghost" className="h-12 px-5 text-destructive" disabled={booking.busy} onClick={() => booking.actions.cancel(item).then(() => window.scrollTo({ top: 0, behavior: 'smooth' }))}>{sampleSite ? '체험 취소' : '신청 취소'}</Button>
          ) : null}
          {live ? null : <Button asChild className="h-12 px-5"><Link href="/reserve">다시 예약하기</Link></Button>}
        </div>
        {item.status === 'confirmed' ? <p className="mt-4 text-label text-muted-foreground">예약 시간을 바꾸거나 취소하려면 <a href={`tel:${salon.contact.phone}`} className="tabular-nums underline underline-offset-4">{salon.contact.phone}</a>로 전화해 주세요.</p> : null}
      </div>
      <aside className="self-start">
        {designer ? <Photo image={designer.photo} alt={`${designer.name} ${designer.role}`} sizes="(min-width: 1024px) 384px, 112px" className="aspect-[3/4] w-28 lg:w-full" /> : null}
        <h2 className="mt-7 text-title-md font-medium">오시기 전에</h2>
        <dl className="mt-3 border-t border-border">
          {salon.guides.map(({ title, text }) => (
            <div key={title} className="border-b border-border py-4"><dt className="text-body font-medium">{title}</dt><dd className="mt-1 text-body-sm text-pretty text-soft-foreground">{text}</dd></div>
          ))}
        </dl>
      </aside>
    </div>
  )
}
