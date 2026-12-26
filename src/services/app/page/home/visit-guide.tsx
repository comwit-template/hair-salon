'use client'

import Link from 'next/link'
import type { Salon } from '@/lib/salon'
import { cn } from '@/lib/utils'
import { HoursTable, Photo, textLink, Title } from '@/services/app/_components'

export function VisitGuide({ salon }: { salon: Salon }) {
  const { location } = salon
  return (
    <section className="grid items-end pt-24 md:grid-cols-2 md:pt-44 lg:grid-cols-[1fr_2fr]">
      <div className="px-5 pb-8 md:order-1 md:px-8 md:pb-10">
        <Title en="Visit">오시는 길</Title>
        <p className="mt-6 text-body md:mt-10">{location.address}</p>
        <HoursTable hours={salon.hours} className="mt-5" />
        <Link href="/location" className={cn(textLink, 'mt-2')}>교통편과 주차 안내</Link>
      </div>
      <Photo image={location.image} alt={`${salon.koreanName} 입구`} sizes="(min-width: 768px) 67vw, 100vw" className="aspect-[3/2] w-full md:order-2" />
    </section>
  )
}
