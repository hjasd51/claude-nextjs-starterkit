# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 프로젝트 개요

### 프로젝트명
**Claude Next.js Starter Kit**

### 기술 스택
- **프레임워크**: Next.js 16.2.10 (App Router, Turbopack)
- **언어**: TypeScript 5
- **UI 라이브러리**: React 19.2.4
- **스타일링**: Tailwind CSS v4 + PostCSS v4
- **UI 컴포넌트**: shadcn/ui
- **린팅**: ESLint 9 (Next.js 기본 설정)
- **빌드 번들러**: Turbopack (Next.js 기본)

### 개발 환경 설정

#### 필수 도구
- Node.js 18+ (npm 또는 yarn, pnpm, bun)
- 코드 에디터 (VS Code 권장)

#### 경로 설정
- TypeScript `paths` 설정: `@/*` → 루트 디렉토리
- 절대 경로 사용 가능: `@/components/ui/button`

---

## 프로젝트 구조

```
src-root/
├── app/                      # App Router (Next.js 13+)
│   ├── layout.tsx           # 루트 레이아웃 (메타데이터, 폰트 설정)
│   ├── page.tsx             # 홈 페이지 (/)
│   ├── globals.css          # 전역 스타일 (Tailwind, 커스텀 CSS)
│   └── components/          # 페이지 내 컴포넌트
│       ├── HeroSection.tsx
│       ├── FeatureCard.tsx
│       └── TechStack.tsx
│
├── components/              # 재사용 가능한 컴포넌트
│   └── ui/                 # shadcn/ui 컴포넌트들
│       ├── button.tsx
│       ├── card.tsx
│       └── badge.tsx
│
├── public/                 # 정적 파일 (이미지, 폰트 등)
├── .next/                  # 빌드 결과 (자동 생성)
│
├── app/globals.css        # 전역 Tailwind 설정
├── next.config.ts         # Next.js 설정
├── tsconfig.json          # TypeScript 설정
├── tailwind.config.ts     # Tailwind 설정 (있을 경우)
├── postcss.config.mjs     # PostCSS 설정 (Tailwind v4용)
├── eslint.config.mjs      # ESLint 설정
├── components.json        # shadcn/ui 설정
├── package.json           # 의존성 관리
└── package-lock.json      # 잠금 파일
```

---

## 주요 명령어

### 개발 서버
```bash
npm run dev
# http://localhost:3000에서 개발 서버 시작
# Turbopack으로 빠른 핫 리로드 지원
# 파일 변경 시 자동으로 브라우저 갱신
```

### 프로덕션 빌드
```bash
npm run build
# .next 디렉토리에 프로덕션 빌드 생성
# 빌드 최적화 및 정적 생성 수행
```

### 프로덕션 서버 실행
```bash
npm start
# npm run build 후 프로덕션 빌드 실행
# http://localhost:3000에서 실행
```

### 린팅
```bash
npm run lint
# ESLint로 코드 검사
# Next.js 기본 규칙 + TypeScript 규칙 적용
```

---

## 아키텍처 및 설계 원칙

### 고수준 구조

```
┌─────────────────────────┐
│   next.config.ts        │ (Next.js 설정)
└────────────┬────────────┘
             │
    ┌────────┴────────┐
    │                 │
    ▼                 ▼
┌─────────────┐  ┌──────────────┐
│ app/        │  │ components/  │
│(페이지)    │  │ (UI 컴포넌트)│
│- layout.tsx│  │- ui/         │
│- page.tsx  │  │  - button    │
│- globals   │  │  - card      │
│  .css      │  │  - badge     │
└────────────┘  └──────────────┘
      │                │
      └────────┬───────┘
               │
        ┌──────▼──────┐
        │ Tailwind CSS│
        │ + PostCSS   │
        └─────────────┘
```

### 레이아웃 계층
1. **RootLayout** (`app/layout.tsx`)
   - 메타데이터 설정
   - Google Fonts 설정 (Geist Sans, Geist Mono)
   - 전역 스타일 임포트
   - HTML 구조 정의

2. **Page 컴포넌트** (`app/page.tsx`)
   - 홈 페이지 콘텐츠
   - 컴포넌트 조합
   - 데이터 로직

3. **Feature 컴포넌트** (`app/components/`)
   - 페이지 내 재사용 가능한 컴포넌트
   - props 기반 렌더링

4. **UI 컴포넌트** (`components/ui/`)
   - shadcn/ui 기본 컴포넌트
   - 반응형 디자인 내장
   - Tailwind CSS 클래스 활용

### 스타일링 원칙
- **Tailwind CSS v4**: 기본 스타일링
- **PostCSS**: CSS 전처리 (Tailwind v4 필수)
- **커스텀 CSS**: `app/globals.css`에 필요한 경우만 추가
- **컴포넌트 스코핑**: Tailwind 클래스로 컴포넌트별 스타일 관리

### 타입 안전성
- 모든 파일에서 TypeScript 사용 (`strict: true`)
- `type` 키워드로 명시적 타입 정의
- 컴포넌트 props는 반드시 타입 정의
- Next.js 기본 타입 활용 (`Metadata`, `ReactNode` 등)

---

## 개발 가이드

### 새로운 페이지 추가
1. `app/[route-name]/page.tsx` 생성
2. 레이아웃이 필요하면 `layout.tsx` 생성
3. 페이지별 메타데이터 설정

```typescript
// app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About this project",
};

export default function About() {
  return <div>About Page</div>;
}
```

### 새로운 컴포넌트 추가
- 페이지 특화 컴포넌트: `app/components/[ComponentName].tsx`
- 재사용 UI 컴포넌트: `components/ui/[component-name].tsx`
- 타입 정의는 컴포넌트 파일 내에서

```typescript
// app/components/MyComponent.tsx
interface MyComponentProps {
  title: string;
  description?: string;
}

export default function MyComponent({ title, description }: MyComponentProps) {
  return (
    <div className="p-4 bg-gray-100">
      <h2 className="text-2xl font-bold">{title}</h2>
      {description && <p className="text-gray-600">{description}</p>}
    </div>
  );
}
```

### Tailwind CSS 사용
- 유틸리티 클래스 우선 사용
- 반응형: `sm:`, `md:`, `lg:`, `xl:` 프리픽스 활용
- 다크모드: `dark:` 프리픽스 (설정 필요)

```html
<!-- 반응형 예시 -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 md:p-6">
  <!-- 모바일: 1열, 태블릿: 2열, 데스크톱: 3열 -->
</div>
```

### 코드 스타일
- **들여쓰기**: 2칸 (TypeScript 표준)
- **변수/함수**: camelCase
- **컴포넌트**: PascalCase
- **파일명**: kebab-case (컴포넌트 제외)
- **주석**: 한국어로 작성 (꼭 필요한 경우만)

```typescript
// 좋은 예시
const getUserData = async () => {
  // 사용자 데이터 조회
  return await fetch('/api/user');
};

export default function UserProfile() {
  return <div>Profile</div>;
}
```

---

## 배포 체크리스트

### 빌드 전
- [ ] `npm run lint` 실행 및 에러 수정
- [ ] `npm run build` 성공 확인
- [ ] 로컬에서 `npm start`로 프로덕션 빌드 테스트
- [ ] 환경 변수 설정 (`.env.local` 확인)

### 배포 후
- [ ] 배포된 URL에서 모든 페이지 접근 확인
- [ ] 반응형 디자인 테스트 (모바일/태블릿/데스크톱)
- [ ] 이미지 로딩 확인
- [ ] 성능 체크 (Lighthouse)

---

## 주의사항

### Watchpack 에러
개발 중 "Watchpack Error: UNKNOWN: unknown error, watch" 메시지가 나타날 수 있습니다.
- 원인: Windows 파일 시스템의 파일 감시 문제
- 영향: 없음 (서버는 정상 작동)
- 해결책: 무시하거나 ESLint 규칙 조정

### TypeScript 엄격 모드
`tsconfig.json`에서 `strict: true`로 설정되어 있습니다.
- `any` 타입 사용 금지
- 모든 함수의 반환 타입 명시 권장
- null/undefined 체크 필수

### 경로 임포트
절대 경로 사용 시 `@/` 프리픽스 필수:
```typescript
// ✅ 올바른 방법
import { Button } from '@/components/ui/button';

// ❌ 피할 방법
import { Button } from '../../../components/ui/button';
```

---

## 참고 자료

- [Next.js 16 공식 문서](https://nextjs.org/docs)
- [React 19 공식 문서](https://react.dev)
- [TypeScript 공식 문서](https://www.typescriptlang.org/docs)
- [Tailwind CSS 공식 문서](https://tailwindcss.com/docs)
- [shadcn/ui 컴포넌트 라이브러리](https://ui.shadcn.com)
- [Turbopack 문서](https://turbo.build/pack/docs)

---

## 마지막 주의사항

- 모든 페이지/컴포넌트에서 메타데이터 설정
- 성능 최적화: Next.js Image 컴포넌트 사용 (웹 이미지 시)
- 불필요한 클라이언트 컴포넌트 `'use client'` 선언 제거
- API 라우트는 `app/api/` 디렉토리에 생성
