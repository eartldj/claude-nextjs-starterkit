// 사이트 공통 정보 상수 (메타데이터, 헤더, 푸터에서 공유)
export const SITE = {
  NAME: 'Next Starter Kit',
  DESCRIPTION: '웹 개발을 빠르게 시작하기 위한 Next.js 스타터킷',
  TECH_STACK: 'Next.js 16 · Tailwind CSS v4 · shadcn/ui',
} as const

// 네비게이션 항목 (데스크톱 헤더와 모바일 메뉴가 공유)
export const NAV_ITEMS = [
  { href: '/', label: '홈' },
  { href: '/#features', label: '기능' },
  { href: '/#stack', label: '기술스택' },
] as const
