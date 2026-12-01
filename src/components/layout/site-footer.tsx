import { SITE } from '@/constants/site'

// 하단 푸터: 저작권 문구와 기술스택 표기
export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {currentYear} {SITE.NAME}. All rights reserved.
        </p>
        <p>{SITE.TECH_STACK}</p>
      </div>
    </footer>
  )
}
