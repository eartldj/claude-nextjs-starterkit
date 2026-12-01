import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { SITE } from '@/constants/site'

// 첫 화면 히어로 영역: 사이트 소개와 주요 이동 버튼
export function HeroSection() {
  return (
    <section className="flex flex-col items-center gap-6 px-4 py-24 text-center">
      <p className="text-sm font-medium text-muted-foreground">
        {SITE.TECH_STACK}
      </p>
      <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
        {SITE.DESCRIPTION}
      </h1>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button render={<Link href="/#features" />} size="lg">
          기능 둘러보기
        </Button>
        <Button render={<Link href="/#stack" />} variant="outline" size="lg">
          기술스택 보기
        </Button>
      </div>
    </section>
  )
}
