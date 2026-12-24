'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CheckIcon, CopyIcon, ExternalLinkIcon, PhoneIcon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { toast } from '@/lib/components/ui/toast'
import { cn } from '@/lib/utils'
import { container, HoursTable, Photo, sectionTitle, Title } from '@/services/app/_components'
import { useSalon } from '@/services/app/state/salon'

export default function Location() {
  const salon = useSalon((state) => ({ view: state.view.suspend() }))
  if (!salon.view.data) return null
  const { location, contact, name, koreanName, hours, guides, space } = salon.view.data.salon
  return (
    <div className="pt-6 pb-24 md:pt-12 md:pb-0">
      <Title as="h1" en="Visit" className={container}>오시는 길</Title>
      <div className="mt-7 grid gap-8 md:mt-12 md:grid-cols-[2fr_1fr] md:gap-0">
        <div className="relative self-start">
          <Photo image={location.map} alt="약도" eager sizes="(min-width: 768px) 67vw, 100vw" className="aspect-[3/2] w-full" />
          <span style={{ left: `${location.x}%`, top: `${location.y}%` }} className="absolute flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <span className="bg-foreground px-4 pt-1.5 pb-2 font-serif text-[1.75rem] leading-none font-light text-background">{name}</span>
            <span aria-hidden="true" className="h-8 w-px bg-foreground" />
          </span>
        </div>
        <div className="px-5 md:px-8">
          <p className="text-title-lg font-medium tracking-[-0.03em] text-pretty">{location.address}</p>
          <p className="mt-5 flex flex-wrap gap-2">
            <CopyButton text={location.address} />
            {location.mapUrl ? (
              <Button asChild variant="outline" className="h-12 px-5"><Link href={location.mapUrl} prefetch={false} target="_blank" rel="noreferrer"><ExternalLinkIcon /> 지도에서 열기</Link></Button>
            ) : null}
            <Button asChild variant="outline" className="h-12 px-5"><a href={`tel:${contact.phone}`}><PhoneIcon /> {contact.phone}</a></Button>
          </p>
          <Guides rows={location.guides} className="mt-8" />
        </div>
      </div>
      <div className={cn(container, 'grid gap-14 pt-20 md:grid-cols-2 md:gap-16 md:pt-32')}>
        <section>
          <h2 className={sectionTitle}>영업시간</h2>
          <HoursTable hours={hours} className="mt-5" />
        </section>
        <section>
          <h2 className={sectionTitle}>오시기 전에</h2>
          <Guides rows={guides} className="mt-5" />
        </section>
      </div>
      <ul className="grid gap-y-10 pt-20 md:grid-cols-2 md:gap-y-0 md:pt-32">
        {[{ name: '들어오는 문', text: '', image: location.image }, ...space].map((scene) => (
          <li key={scene.name} className="md:last:odd:col-span-2">
            <Photo image={scene.image} alt={`${koreanName} ${scene.name}`} sizes="(min-width: 768px) 60vw, 100vw" className="aspect-[3/2] w-full md:in-[li:last-child:nth-child(odd)]:aspect-[2/1]" />
            <div className="px-5 pt-3 md:px-8 md:pt-4 md:pb-14">
              <h2 className="text-body font-medium">{scene.name}</h2>
              {scene.text ? <p className="text-body text-pretty text-soft-foreground">{scene.text}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Guides({ rows, className }: { rows: { title: string; text: string }[]; className?: string }) {
  return (
    <dl className={cn('border-t border-border', className)}>
      {rows.map(({ title, text }) => (
        <div key={title} className="border-b border-border py-4">
          <dt className="text-body font-medium">{title}</dt>
          <dd className="mt-1 text-body text-pretty text-soft-foreground">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      type="button"
      className="h-12 px-5"
      onClick={() =>
        navigator.clipboard.writeText(text).then(
          () => setCopied(true),
          () => toast.error('복사하지 못했어요. 주소를 길게 눌러 주세요.'),
        )
      }
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? '복사했어요' : '주소 복사'}
    </Button>
  )
}
