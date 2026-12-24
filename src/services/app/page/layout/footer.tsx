'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Salon } from '@/lib/salon'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import { container, latin } from '@/services/app/_components'
import { menu } from './menu'

export function Footer({ salon }: { salon: Salon }) {
  const pathname = usePathname()
  if (pathname === '/reserve') return null
  const { contact, location } = salon
  const facts = [contact.owner && `대표 ${contact.owner}`, contact.businessNumber && `사업자등록번호 ${contact.businessNumber}`].filter(Boolean)
  return (
    <footer className="mt-auto bg-[#191a1a] text-[#c9ccc8]">
      <div className={cn(container, 'grid gap-10 pt-14 pb-10 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-16 md:pt-20')}>
        <p aria-hidden="true" className={cn(latin, 'text-[7rem] text-[#e6e7e4] md:text-[10rem]')}>{salon.name}</p>
        <address className="space-y-1 text-label not-italic">
          <p className="mb-3 text-body text-[#e6e7e4]">{salon.koreanName}</p>
          <p>{location.address}</p>
          <p><a href={`tel:${contact.phone}`} className="tabular-nums underline-offset-4 hover:underline">{contact.phone}</a></p>
          {contact.email ? <p>{contact.email}</p> : null}
          {contact.instagram ? <p><Link href={contact.instagram} prefetch={false} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">인스타그램</Link></p> : null}
          {facts.length ? <p>{facts.join(' · ')}</p> : null}
        </address>
        <nav aria-label="아래 메뉴">
          <ul className="grid grid-cols-2 gap-x-10 text-label md:block md:text-right">
            {[...menu, { href: '/booking', label: '예약 확인' }].map(({ href, label }) => (
              <li key={href}><Link href={href} className="inline-flex min-h-10 items-center underline-offset-4 hover:underline">{label}</Link></li>
            ))}
          </ul>
        </nav>
        {sampleSite ? <p className="text-caption text-[#9da19e] md:col-span-3">견본 사이트예요. 살롱과 디자이너, 가격, 예약 현황은 가상이고 사진은 AI로 만들었어요.</p> : null}
      </div>
    </footer>
  )
}
