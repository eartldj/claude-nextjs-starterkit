# Next Starter Kit

웹 개발을 빠르게 시작할 수 있도록 만든 Next.js 스타터킷입니다.
App Router, TypeScript, Tailwind CSS v4, shadcn/ui를 기본으로 설정하고, 다크모드와 공통 레이아웃을 미리 구성해 두었습니다.

## 기술스택

| 기술                 | 버전     | 용도                                            |
| -------------------- | -------- | ----------------------------------------------- |
| Next.js (App Router) | 16.4     | React 기반 풀스택 프레임워크                    |
| TypeScript           | 5        | 정적 타입 검사 (strict 모드)                    |
| Tailwind CSS         | 4.3      | CSS 기반 스타일링 (`tailwind.config` 파일 없음) |
| shadcn/ui            | CLI 4.x  | 복사해서 쓰는 UI 컴포넌트 (base-nova 프리셋)    |
| lucide-react         | 1.x      | 아이콘                                          |
| next-themes          | 0.4      | 다크모드 (라이트, 다크, 시스템)                 |
| Prettier, ESLint     | 3.x, 9.x | 코드 포맷과 품질 점검                           |

## 시작하기

### 요구사항

- Node.js 20.9 이상 (Next.js 16 최소 요구 버전)
- npm

### 설치와 실행

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열면 확인할 수 있습니다.

## 스크립트

| 명령어                 | 설명                               |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | 개발 서버 실행 (Turbopack)         |
| `npm run build`        | 프로덕션 빌드                      |
| `npm run start`        | 빌드 결과물 실행 (`build` 후 사용) |
| `npm run lint`         | ESLint 검사                        |
| `npm run format`       | Prettier로 전체 파일 포맷          |
| `npm run format:check` | 포맷 위반 여부만 검사 (CI용)       |

## 폴더 구조

```
src/
├─ app/                      # 라우트 (App Router)
│  ├─ layout.tsx             # 루트 레이아웃 (테마, 헤더, 푸터)
│  ├─ page.tsx               # 홈 화면
│  ├─ not-found.tsx          # 404 페이지
│  └─ globals.css            # Tailwind 설정과 테마 색상 변수
├─ components/
│  ├─ ui/                    # shadcn/ui 컴포넌트 (CLI로 추가)
│  ├─ layout/                # 헤더, 푸터, 모바일 메뉴
│  ├─ home/                  # 홈 화면 섹션 (히어로, 기능, 기술스택)
│  └─ theme/                 # 다크모드 Provider와 토글
├─ constants/                # 사이트 정보, 네비게이션, 테마, 홈 데이터 상수
└─ lib/
   └─ utils.ts               # cn() 클래스 병합 유틸
```

## 자주 하는 작업

### 새 페이지 추가

`src/app/` 아래에 폴더를 만들고 `page.tsx`를 작성하면 라우트가 생성됩니다.

```tsx
// src/app/about/page.tsx
export default function AboutPage() {
  return <main className="px-4 py-16">소개 페이지</main>
}
```

헤더 메뉴에 노출하려면 `src/constants/site.ts`의 `NAV_ITEMS`에 항목을 추가합니다. 데스크톱 네비와 모바일 메뉴가 함께 사용합니다.

### shadcn/ui 컴포넌트 추가

```bash
npx shadcn@latest add dialog
```

컴포넌트 코드는 `src/components/ui/`에 복사되므로 자유롭게 수정할 수 있습니다. 설치 시 npm peer dependency 경고가 나오면 CLI가 안내하는 옵션(`--legacy-peer-deps` 등)을 선택하세요.

### 홈 화면 데이터 수정

기능 카드와 기술스택 카드의 내용은 `src/constants/home.ts`에 있습니다. 컴포넌트를 건드리지 않고 데이터만 바꾸면 됩니다.

### 사이트 정보 변경

사이트명, 설명, 기술스택 문구는 `src/constants/site.ts`의 `SITE`에서 관리합니다. 메타데이터, 헤더, 푸터, 히어로가 모두 이 값을 참조합니다.

## 코드 스타일

- `.prettierrc` 기준: 세미콜론 없음, 작은따옴표, 들여쓰기 2칸
- 저장 전 `npm run format`으로 맞추고, CI나 커밋 전에는 `npm run format:check`로 확인합니다.
- 주석과 문서는 한국어로 작성합니다.
- 매직 넘버와 하드코딩된 문자열은 `src/constants/`에 상수로 분리합니다.

## 참고 문서

- [Next.js 설치 가이드](https://nextjs.org/docs/app/getting-started/installation)
- [Tailwind CSS v4 Next.js 가이드](https://tailwindcss.com/docs/installation/framework-guides/nextjs)
- [shadcn/ui 문서](https://ui.shadcn.com/docs)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [lucide-react 아이콘 목록](https://lucide.dev/icons)
