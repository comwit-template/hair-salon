'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const tabs = [
  { href: '/', label: '홈' },
  { href: '/styles', label: '스타일' },
  { href: '/reserve', label: '예약' },
  { href: '/designers', label: '디자이너' },
  { href: '/services', label: '가격' },
]

/** 휴대폰의 아래 막대. 그림 없이 글자만 두고 예약만 먹색으로 채운다. 예약하는 화면은 아래에 그 화면의 단추를 둔다. */
export function TabBar() {
  const pathname = usePathname()
  if (pathname === '/reserve') return null
  return (
    <>
      <div aria-hidden="true" className="h-[calc(3.5rem+env(safe-area-inset-bottom))] bg-[#191a1a] md:hidden" />
      <nav aria-label="바로가기" className="fixed inset-x-0 bottom-0 z-appbar bg-background pb-[env(safe-area-inset-bottom)] md:hidden">
        <ul className="grid h-14 grid-cols-5">
          {tabs.map(({ href, label }) => {
            const current = href === '/' ? pathname === '/' : pathname.startsWith(href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={current ? 'page' : undefined}
                  className={cn('flex h-full items-center justify-center text-label', href === '/reserve' ? 'bg-foreground font-medium text-background' : current ? 'font-semibold' : 'text-muted-foreground')}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
