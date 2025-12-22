# Visual Testing

Next.js + Tailwind CSS + Cypress로 구성된 프로젝트입니다.

## 기술 스택

- **Next.js 14** - React 프레임워크
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Cypress** - E2E 및 컴포넌트 테스팅
- **TypeScript** - 타입 안정성

## 시작하기

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm start
```

## 테스팅

### Cypress E2E 테스트 실행

```bash
# Cypress 테스트 러너 열기
npm run cypress:open

# 헤드리스 모드로 테스트 실행
npm run cypress:run
```

## 프로젝트 구조

```
visual-testing/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 루트 레이아웃
│   ├── page.tsx           # 홈 페이지
│   └── globals.css        # 전역 스타일 (Tailwind 포함)
├── cypress/               # Cypress 테스트
│   ├── e2e/              # E2E 테스트
│   ├── component/        # 컴포넌트 테스트
│   ├── fixtures/         # 테스트 데이터
│   └── support/          # 지원 파일
├── cypress.config.ts      # Cypress 설정
├── tailwind.config.js     # Tailwind CSS 설정
├── postcss.config.js      # PostCSS 설정
└── next.config.js         # Next.js 설정
```