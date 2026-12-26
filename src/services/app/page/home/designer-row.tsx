'use client'

import Link from 'next/link'
import { workDays, type Designer, type Salon } from '@/lib/salon'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container, Photo, Title } from '@/services/app/_components'

export function DesignerRow({ salon, designers }: { salon: Salon; designers: Designer[] }) {
  if (!designers.length) return null
  return (
    <section className="pt-24 md:pt-44">
      <div className={container}><Title en="Designers">디자이너별 담당 스타일</Title></div>
      <ul className="mt-7 grid grid-cols-2 gap-y-7 md:mt-12 md:grid-cols-4">
        {designers.map((designer) => (
          <li key={designer.id}>
            <Link href={`/designers#${designer.slug}`} className={cn('group block', focusRing)}>
              <span className="block overflow-hidden max-md:ml-3 max-md:w-24"><Photo image={designer.photo} alt={`${designer.name} ${designer.role}`} sizes="(min-width: 768px) 25vw, 50vw" className="aspect-[3/4] w-full object-cover" /></span>
              <span className="block px-3 pt-3.5 md:px-5">
                <span className="flex items-baseline gap-2"><span className="text-title-md font-medium">{designer.name}</span><span className="text-label text-muted-foreground">{designer.role}</span></span>
                <span className="mt-1 block text-label text-pretty text-soft-foreground md:text-body">{designer.line}</span>
                <span className="mt-1 block text-label text-muted-foreground">{workDays(salon, designer.week)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
