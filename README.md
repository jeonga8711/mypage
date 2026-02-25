# 프론트엔드 개발자 포트폴리오 기능 명세서

## 개요

- **형식**: Single Page Application (SPA), 세로 스크롤
- **대상**: 기업 채용 담당자, 외주 클라이언트
- **스택**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **배포**: Vercel

---

## 1. 공통 기능

### 1-1. 네비게이션 바 (Header)

- 최상단 고정(sticky), 스크롤 시 배경 반투명 블러 처리
- 로고(이름 또는 이니셜) 클릭 시 Hero 섹션으로 스크롤 이동
- 메뉴 항목: Hero / About / Skills / Projects / Career / Contact
- 메뉴 클릭 시 해당 섹션으로 부드러운 스크롤(smooth scroll) 이동
- 현재 뷰포트에 보이는 섹션 메뉴 항목 활성화(active indicator)
- 모바일: 햄버거 메뉴로 전환, 메뉴 선택 시 자동 닫힘

### 1-2. 다크/라이트 모드

- 시스템 설정 자동 감지 후 적용
- 우측 상단 토글 버튼으로 수동 전환
- 선택값 `localStorage` 저장(새로고침 유지)

### 1-3. 스크롤 업 버튼

- 일정 px 이상 스크롤 시 우측 하단에 표시
- 클릭 시 최상단으로 부드럽게 이동

---

## 2. 섹션별 기능 명세

### 2-1. Hero 섹션

**목적**: 첫인상, 직군 및 핵심 메시지 전달

| 요소 | 내용 |
|---|---|
| 메인 타이틀 | 이름 + 직군 텍스트 타이핑 애니메이션 |
| 서브 타이틀 | 한 줄 슬로건 (예: "기업 성장을 코드로 만드는 개발자") |
| CTA 버튼 | "프로젝트 보기" → Projects 섹션 / "연락하기" → Contact 섹션 |
| 프로필 이미지 | 원형 이미지, 없을 경우 이니셜 아바타 대체 |
| 배경 | subtle gradient 또는 particle 애니메이션 |

### 2-2. About 섹션

**목적**: 인물 신뢰도 및 개발 철학 전달

- 자기소개 텍스트 (3~4문장)
- 핵심 역량 키워드 카드 (예: 성능 최적화, 협업, 코드 품질)
- 이력서(PDF) 다운로드 버튼
- GitHub / LinkedIn 외부 링크 아이콘

### 2-3. Skills 섹션

**목적**: 기술 스택 한눈에 파악

- 카테고리 탭 분류: Frontend / Backend / DevOps / Tools
- 각 기술 아이콘 + 이름 카드 그리드
- 숙련도 표시 (프로그레스 바 또는 레벨 뱃지: Familiar / Proficient / Expert)
- hover 시 간략 설명 툴팁

### 2-4. Projects 섹션

**목적**: 실제 결과물로 역량 증명

- 카드 리스트 (2~3열 그리드)
- 각 카드 구성:
  - 프로젝트 썸네일 이미지
  - 프로젝트명 + 한 줄 설명
  - 사용 기술 태그 (chip)
  - 기간 표시
  - 버튼: "GitHub 보기" / "라이브 데모" (없으면 비활성)
- 카드 클릭 시 상세 모달(Modal) 오픈:
  - 상세 설명, 주요 기능, 기여도(단독/팀), 성과 수치
- 카테고리 필터 탭 (전체 / 개인 / 팀 / 외주)

### 2-5. Career 섹션

**목적**: 경력 타임라인으로 신뢰감 형성

- 세로 타임라인 UI
- 각 항목: 회사명, 직책, 재직 기간, 주요 업무 bullet 3~5개
- 학력/자격증 서브 섹션 (접기/펼치기 토글)

### 2-6. Contact 섹션

**목적**: 기업 담당자가 바로 연락할 수 있는 채널 제공

- 이메일 문의 폼:
  - 필드: 이름, 이메일, 문의 유형(select), 메시지
  - 클라이언트 유효성 검사 (필수값, 이메일 형식)
  - 제출 시 Next.js API Route를 통해 이메일 발송 (Nodemailer 또는 Resend)
  - 성공/실패 토스트 알림
- 소셜 링크 아이콘: GitHub, LinkedIn, 이메일

---

## 3. 성능 및 SEO

| 항목 | 구현 방식 |
|---|---|
| 메타데이터 | Next.js `metadata` API로 OG 태그, title, description 설정 |
| 이미지 최적화 | `next/image` 컴포넌트 사용 |
| 폰트 | `next/font`로 Google Fonts 최적화 로딩 |
| 접근성 | 시맨틱 HTML, aria-label, 키보드 탐색 지원 |
| 스크롤 애니메이션 | Intersection Observer API 기반 fade-in (라이브러리: Framer Motion) |

---

## 4. 파일 구조 (핵심)

```
src/
├── app/
│   ├── page.tsx              # 메인 페이지 (섹션 조합)
│   ├── layout.tsx            # 공통 레이아웃, 메타데이터
│   └── api/contact/route.ts  # 이메일 발송 API
├── components/
│   ├── layout/               # Header, Footer
│   └── sections/             # Hero, About, Skills, Projects, Career, Contact
├── data/
│   └── portfolio.ts          # 프로젝트/경력/기술 정적 데이터
└── lib/
    └── utils.ts              # 공통 유틸
```

---

## 5. 외부 의존성

| 패키지 | 용도 |
|---|---|
| `framer-motion` | 스크롤 애니메이션, 모달 트랜지션 |
| `resend` 또는 `nodemailer` | Contact 폼 이메일 발송 |
| `react-hook-form` + `zod` | 폼 유효성 검사 |
| `lucide-react` | 아이콘 |
| `next-themes` | 다크/라이트 모드 |

---

## 6. 환경변수 (`.env.local`)

```
RESEND_API_KEY=...         # 이메일 발송 API 키
CONTACT_EMAIL=...          # 수신 이메일 주소
```
