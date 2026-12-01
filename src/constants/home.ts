import {
  Code2,
  Layers,
  Moon,
  Palette,
  Smartphone,
  Zap,
  type LucideIcon,
} from 'lucide-react'

// 홈 화면 기능 카드 데이터
export interface FeatureItem {
  icon: LucideIcon
  title: string
  description: string
}

export const FEATURE_ITEMS: readonly FeatureItem[] = [
  {
    icon: Zap,
    title: '빠른 시작',
    description: 'Next.js App Router 기반으로 바로 개발을 시작할 수 있습니다.',
  },
  {
    icon: Code2,
    title: '타입 안정성',
    description: 'TypeScript strict 모드로 설정되어 있어 실수를 줄여 줍니다.',
  },
  {
    icon: Palette,
    title: '디자인 시스템',
    description:
      'shadcn/ui 컴포넌트를 복사해 와서 자유롭게 수정할 수 있습니다.',
  },
  {
    icon: Moon,
    title: '다크모드',
    description:
      '라이트, 다크, 시스템 설정을 지원하는 테마 전환 기능이 포함되어 있습니다.',
  },
  {
    icon: Smartphone,
    title: '반응형 레이아웃',
    description:
      '모바일에서는 햄버거 메뉴, 데스크톱에서는 가로 네비게이션을 제공합니다.',
  },
  {
    icon: Layers,
    title: '코드 스타일 통일',
    description: 'Prettier로 포맷을 맞추고 ESLint로 코드 품질을 점검합니다.',
  },
]

// 기술스택 카드 데이터
export interface StackItem {
  name: string
  description: string
}

export const STACK_ITEMS: readonly StackItem[] = [
  {
    name: 'Next.js 16',
    description: 'App Router 기반 풀스택 React 프레임워크',
  },
  { name: 'TypeScript', description: '정적 타입으로 안정적인 코드 작성' },
  { name: 'Tailwind CSS v4', description: 'CSS 기반 설정으로 빠른 스타일링' },
  {
    name: 'shadcn/ui',
    description: '접근성을 고려한 재사용 가능한 UI 컴포넌트',
  },
  { name: 'lucide-react', description: '일관된 디자인의 아이콘 라이브러리' },
  { name: 'next-themes', description: '다크모드 상태 관리' },
]
