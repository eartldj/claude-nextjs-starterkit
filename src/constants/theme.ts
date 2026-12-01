// 다크모드 관련 상수 (테마 값, 표시 라벨, 적용 방식)
export const THEME = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
} as const

export const THEME_OPTIONS = [
  { value: THEME.LIGHT, label: '라이트' },
  { value: THEME.DARK, label: '다크' },
  { value: THEME.SYSTEM, label: '시스템' },
] as const

// html 태그에 붙는 클래스명 기준으로 테마를 적용 (globals.css의 .dark 변수와 연결)
export const THEME_ATTRIBUTE = 'class'
export const DEFAULT_THEME = THEME.SYSTEM
