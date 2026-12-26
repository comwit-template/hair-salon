'use client'

import Link from 'next/link'
import { KINDS, won, type Kind, type Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { container, Picture, textLink } from '@/services/app/_components'

/** 가위질하는 손과 살롱의 말. 아래에 갈래마다 가장 낮은 값을 한 줄로 둔다. */
export function SalonNote({ salon }: { salon: Salon }) {
  const { title, text, image, mobileImage } = salon.note
  const kinds = (Object.keys(KINDS) as Kind[]).flatMap((kind) => {
    const prices = salon.services.filter((service) => service.kind === kind).flatMap((service) => Object.values(service.prices))
    return prices.length ? [{ kind, from: Math.min(...prices) }] : []
  })
  return (
    <section className="pt-24 md:pt-44">
      <Picture image={image} mobileImage={mobileImage} alt="" className="aspect-[4/5] w-full md:aspect-[2/1]" />
      <div className={cn(container, 'grid gap-10 pt-8 md:grid-cols-2 md:gap-16 md:pt-12')}>
        <div>
          <h2 className="text-[1.75rem] leading-[1.32] font-medium tracking-[-0.035em] whitespace-pre-line md:text-[2.75rem]">{title}</h2>
          {text ? <p className="mt-5 max-w-md text-body text-pretty text-soft-foreground">{text}</p> : null}
        </div>
        <div>
          <dl className="border-t border-foreground">
            {kinds.map(({ kind, from }) => (
              <div key={kind} className="flex items-baseline justify-between border-b border-border py-4 text-body tabular-nums"><dt className="font-medium">{KINDS[kind]}</dt><dd>{won(from)}부터</dd></div>
            ))}
          </dl>
          <Link href="/services" className={cn(textLink, 'mt-3')}>머리 길이별 가격과 소요 시간 보기</Link>
        </div>
      </div>
    </section>
  )
}
