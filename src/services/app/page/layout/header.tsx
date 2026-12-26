'use client'

import { useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { Salon } from '@/lib/salon'
import { focusRing } from '@/lib/interaction'
import { cn } from '@/lib/utils'
import { container } from '@/services/app/_components'
import { menu } from './menu'

const onScroll = (update: () => void) => {
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', update)
  return () => {
    removeEventListener('scroll', update)
    removeEventListener('resize', update)
  }
}
const link = cn('flex min-h-11 items-center text-label whitespace-nowrap underline-offset-8 hover:underline', focusRing)

/** 홈에서는 머릿결 사진 위에 밝은 글자로 얹히고, 사진이 지나가면 회벽 바탕과 작은 이름이 나타난다. */
export function Header({ salon }: { salon: Salon }) {
  const pathname = usePathname()
  const passed = useSyncExternalStore(onScroll, () => (document.getElementById('salon-hero')?.getBoundingClientRect().bottom ?? 0) < 72, () => false)
  const over = pathname === '/' && !passed
  return (
    <header className={cn('sticky top-0 z-sticky transition-colors duration-base', over ? 'text-[#e6e7e4]' : 'bg-background/92 text-foreground backdrop-blur-xl')}>
      <div className={cn(container, 'flex h-15 items-center justify-between gap-6 md:h-18')}>
        <Link href="/" aria-label={`${salon.name} ${salon.koreanName} 첫 화면`} tabIndex={over ? -1 : undefined} className={cn('flex min-h-11 items-center font-serif text-[2rem] leading-none font-light transition-opacity duration-slow', over && 'pointer-events-none opacity-0', focusRing)}>
          {salon.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className="flex items-center gap-7 lg:gap-9">
            {menu.map(({ href, label }) => (
              <li key={href} className={cn(href !== '/location' && 'max-md:hidden')}>
                <Link href={href} aria-current={pathname === href ? 'page' : undefined} className={cn(link, pathname.startsWith(href) && 'underline decoration-1')}>{label}</Link>
              </li>
            ))}
            <li><Link href="/booking" className={cn(link, pathname === '/booking' && 'underline decoration-1')}>예약 확인</Link></li>
            <li className="max-md:hidden">
              <Link href="/reserve" className={cn('flex h-10 items-center border px-6 text-label font-medium transition-colors', over ? 'border-current hover:bg-[#e6e7e4] hover:text-[#191a1a]' : 'border-foreground bg-foreground text-background hover:bg-transparent hover:text-foreground', focusRing)}>예약</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
