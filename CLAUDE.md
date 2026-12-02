# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm install            # 의존성 설치 (Node.js 20.9 이상)
npm run dev            # 개발 서버 (Turbopack, http://localhost:3000)
npm run build          # 프로덕션 빌드
npm run start          # 빌드 결과 실행 (build 이후에만)
npm run lint           # ESLint (core-web-vitals + typescript)
npm run format         # Prettier로 전체 포맷
npm run format:check   # 포맷 위반 검사
```

- 테스트 프레임워크와 `test` 스크립트가 없습니다. 단일 테스트 실행 명령도 없으므로 변경 검증은 `lint`와 `build`로 합니다.
- `format:check`는 로컬 설정 파일 `.claude/settings.local.json`에서 경고가 납니다. 프로젝트 소스와 무관한 기존 경고입니다.

## 아키텍처

**레이아웃과 라우팅**

- `src/app/layout.tsx`가 공통 셸을 담당합니다. `ThemeProvider` 안에서 `SiteHeader` → `children` → `SiteFooter` 순서로 렌더링하므로 새 페이지에 헤더와 푸터를 직접 넣지 않습니다.
- `src/app/page.tsx`는 `HeroSection`, `FeaturesSection`, `StackSection`을 조합한 단일 페이지입니다. 헤더 메뉴의 `/#features`, `/#stack` 링크는 각 섹션의 `id`와 짝을 이룹니다. 섹션 `id`를 바꾸면 `NAV_ITEMS`도 함께 바꿔야 합니다.

**데이터와 UI 분리 (`src/constants/`)**

- 컴포넌트는 문구와 데이터를 갖지 않고 `constants/`에서 import해 렌더링합니다.
- `site.ts`의 `NAV_ITEMS`는 데스크톱 헤더(`site-header.tsx`)와 모바일 메뉴(`mobile-nav.tsx`)가 함께 씁니다. 메뉴 항목은 이 배열에만 추가합니다.
- `site.ts`의 `SITE`는 metadata, 헤더, 푸터, 히어로가 함께 참조합니다.
- `home.ts`의 카드 데이터는 `lucide-react` 아이콘 컴포넌트를 값으로 들고 있어 `.ts` 파일이지만 lucide에 의존합니다.

**테마 (다크모드)**

- `theme-provider.tsx`(next-themes)가 `<html>`에 `class="dark"`를 붙이며, 동작은 `theme.ts`의 `THEME_ATTRIBUTE`(`'class'`)와 `DEFAULT_THEME`(`system`)으로 정해집니다.
- `globals.css`의 `@custom-variant dark (&:is(.dark *))`와 `:root` / `.dark` CSS 변수가 실제 색을 바꿉니다. 색은 `bg-background`, `text-muted-foreground` 같은 시맨틱 토큰으로 써야 합니다. `bg-gray-100` 같은 고정 색 클래스는 다크모드에서 깨집니다.
- `layout.tsx`의 `suppressHydrationWarning`은 next-themes가 클래스를 바꾸기 때문에 필요합니다. 제거하지 마세요.

**UI 컴포넌트 (shadcn/ui, `base-nova` 스타일)**

- `src/components/ui/`는 CLI가 복사해 둔 소스 파일이며 라이브러리 의존이 아닙니다. 직접 수정해도 됩니다.
- 이 스타일은 Radix가 아니라 **Base UI**(`@base-ui/react`) 기반입니다. 그래서 `asChild` 대신 `render` prop을 씁니다. 예: `<Button render={<Link href="/" />}>`, `<SheetClose render={<Link ... />}>`. 새 코드도 같은 방식을 따르세요.
- 새 컴포넌트는 `npx shadcn@latest add <name>`으로 추가합니다. 설정은 `components.json`에 있습니다.

**스타일 빌드**

- Tailwind v4는 CSS 기반 설정입니다. `tailwind.config` 파일이 없고 토큰은 `globals.css`의 `@theme inline`에 정의되어 있습니다.
- `next.config.ts`의 `turbopack.rules`가 `*.css`에 `@tailwindcss/turbopack` 로더를 연결합니다. Tailwind 설정을 바꿀 때 이 두 파일을 함께 확인하세요.
- 경로 alias `@/*`는 `src/*`를 가리킵니다 (`tsconfig.json`, `components.json` 공통).

## Next.js 지침

- 이 프로젝트는 Next.js 16이며 breaking change가 있습니다. 코드를 작성하기 전에 `node_modules/next/dist/docs/`를 확인하세요.
- 아래 파일의 지침을 따릅니다.

@AGENTS.md

- `AGENTS.md`의 `BEGIN:nextjs-agent-rules` ~ `END:nextjs-agent-rules` 블록은 `next dev`가 관리합니다. 수동으로 삭제하지 마세요.

## 코드 스타일

- 포맷은 `.prettierrc`(세미콜론 없음, 작은따옴표, 들여쓰기 2칸)를 따릅니다.
- 주석과 문서는 한국어로 작성합니다.
