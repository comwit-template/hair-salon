'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { Button } from '@/lib/components/ui/button'
import { focusRing } from '@/lib/interaction'
import { LENGTHS } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, pageTitle, Photo, sectionTitle, StyleBooking, StyleTile } from '@/services/app/_components'
import { useSalon } from '@/services/app/state/salon'

export default function StyleDetail() {
  const { slug } = useParams<{ slug?: string }>()
  const view = useSalon((state) => ({ view: state.view.suspend() })).view.data
  if (!view || !slug) return null
  const { salon, designers } = view
  const style = salon.styles.find(({ id }) => id === slug)
  if (!style)
    return (
      <div className={cn(container, 'py-24 md:py-40')}>
        <h1 className={pageTitle}>찾는 스타일이 없어요</h1>
        <Button asChild className="mt-6 h-12 px-7 text-body"><Link href="/styles">스타일 보기</Link></Button>
      </div>
    )
  const others = [...salon.styles.filter((item) => item.length === style.length), ...salon.styles.filter((item) => item.length !== style.length)].filter(({ id }) => id !== style.id).slice(0, 4)
  return (
    <div className="pb-24 md:pb-40">
      <div className="grid lg:grid-cols-[2fr_1fr]">
        <div className="no-scrollbar flex snap-x snap-mandatory self-start overflow-x-auto md:grid md:grid-cols-2 md:overflow-hidden lg:sticky lg:top-18">
          <Photo image={style.front} alt={`${style.name} 앞모습`} eager sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 86vw" className="aspect-[4/5] w-[86vw] shrink-0 snap-start md:w-full" />
          <Photo image={style.side} alt={`${style.name} 옆모습`} eager sizes="(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 86vw" className="aspect-[4/5] w-[86vw] shrink-0 snap-end md:w-full" />
        </div>
        <div className="px-5 pt-6 md:px-8 lg:pt-7">
          <p className="text-label text-muted-foreground">{LENGTHS[style.length]}</p>
          <h1 className="mt-1 text-[2rem] leading-tight font-medium tracking-[-0.04em] md:text-[2.75rem]">{style.name}</h1>
          <p className="mt-3 mb-7 text-body text-pretty text-soft-foreground">{style.line}</p>
          <StyleBooking salon={salon} designers={designers} style={style} />
          <Button asChild className="mt-6 h-13 w-full text-body font-medium"><Link href={`/reserve?style=${style.id}`}>날짜 고르기</Link></Button>
          {style.care ? (
            <div className="mt-9">
              <h2 className="text-body font-medium">집에서 손질할 때</h2>
              <p className="mt-1.5 text-body text-pretty text-soft-foreground">{style.care}</p>
            </div>
          ) : null}
        </div>
      </div>
      <section className="pt-20 md:pt-32">
        <h2 className={cn(container, sectionTitle)}>다른 스타일</h2>
        <ul className="mt-5 grid grid-cols-2 gap-y-7 md:mt-7 md:grid-cols-4">
          {others.map((item) => (
            <li key={item.id}><Link href={`/styles/${item.id}`} className={cn('block', focusRing)}><StyleTile salon={salon} style={item} sizes="(min-width: 768px) 25vw, 50vw" /></Link></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
