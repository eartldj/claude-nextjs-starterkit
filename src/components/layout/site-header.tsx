import Link from 'next/link'

import { ThemeToggle } from '@/components/theme/theme-toggle'
import { MobileNav } from '@/components/layout/mobile-nav'
import { NAV_ITEMS, SITE } from '@/constants/site'

// 상단 고정 헤더: 로고, 데스크톱 네비게이션, 테마 토글, 모바일 메뉴
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-lg font-bold">
          {SITE.NAME}
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
