export const personalInfo = {
  name: '박정아',
  nameEn: 'Park Jeonga',
  role: 'Frontend Developer',
  slogan: '기업 성장을 코드로 만드는 개발자',
  email: 'park.jeonga@email.com',
  github: 'https://github.com/parkjeonga',
  linkedin: 'https://linkedin.com/in/parkjeonga',
  resumeUrl: '/resume.pdf',
  bio: [
    '5년간 스타트업부터 대기업까지 다양한 환경에서 프론트엔드 개발을 담당했습니다.',
    'React와 Next.js를 중심으로 성능 최적화와 사용자 경험에 깊은 관심을 가지고 있습니다.',
    '코드 품질과 팀 협업을 중시하며, 지속적인 개선과 학습을 통해 성장하는 개발자입니다.',
    '비즈니스 목표와 기술적 해결책을 연결하는 것에 가장 큰 보람을 느낍니다.',
  ],
  strengths: [
    { icon: '⚡', title: '성능 최적화', desc: 'LCP 개선, 번들 최적화' },
    { icon: '🤝', title: '팀 협업', desc: 'Agile, 코드 리뷰 문화' },
    { icon: '🔍', title: '코드 품질', desc: 'TypeScript, 테스트 주도' },
    { icon: '📱', title: '반응형 UI', desc: 'Mobile-first 설계' },
  ],
}

export interface Skill {
  name: string
  level: 'Familiar' | 'Proficient' | 'Expert'
  tooltip: string
  icon: string
}

export interface SkillCategory {
  label: string
  skills: Skill[]
}

export const skillCategories: Record<string, SkillCategory> = {
  frontend: {
    label: 'Frontend',
    skills: [
      { name: 'React', level: 'Expert', tooltip: 'Hooks, Context, 성능 최적화', icon: '⚛️' },
      { name: 'Next.js', level: 'Expert', tooltip: 'App Router, SSR, ISR', icon: '▲' },
      { name: 'TypeScript', level: 'Expert', tooltip: '엄격 타입, 제네릭', icon: '🔷' },
      { name: 'Tailwind CSS', level: 'Proficient', tooltip: 'utility-first, 반응형', icon: '🎨' },
      { name: 'Redux', level: 'Proficient', tooltip: 'Redux Toolkit, RTK Query', icon: '🔄' },
      { name: 'Framer Motion', level: 'Familiar', tooltip: '애니메이션, 트랜지션', icon: '✨' },
    ],
  },
  backend: {
    label: 'Backend',
    skills: [
      { name: 'Node.js', level: 'Proficient', tooltip: 'Express, API 설계', icon: '🟢' },
      { name: 'Supabase', level: 'Proficient', tooltip: 'PostgreSQL, Auth, Storage', icon: '⚡' },
      { name: 'PostgreSQL', level: 'Familiar', tooltip: 'CRUD, 조인, 인덱스', icon: '🐘' },
      { name: 'REST API', level: 'Expert', tooltip: 'RESTful 설계, 문서화', icon: '🔗' },
    ],
  },
  devops: {
    label: 'DevOps',
    skills: [
      { name: 'Vercel', level: 'Expert', tooltip: '배포, 도메인, 환경변수', icon: '▲' },
      { name: 'GitHub Actions', level: 'Proficient', tooltip: 'CI/CD 파이프라인', icon: '⚙️' },
      { name: 'Docker', level: 'Familiar', tooltip: '컨테이너, Compose', icon: '🐳' },
    ],
  },
  tools: {
    label: 'Tools',
    skills: [
      { name: 'Git', level: 'Expert', tooltip: '브랜치 전략, 코드 리뷰', icon: '🔀' },
      { name: 'Figma', level: 'Proficient', tooltip: '디자인 협업, 핸드오프', icon: '🎯' },
      { name: 'Jest', level: 'Proficient', tooltip: '단위 테스트, 모킹', icon: '🧪' },
      { name: 'VS Code', level: 'Expert', tooltip: '확장, 디버깅', icon: '💻' },
    ],
  },
}

export type ProjectCategory = 'all' | 'personal' | 'team' | 'freelance'

export interface Project {
  id: string
  title: string
  summary: string
  description: string
  features: string[]
  contribution: string
  outcome: string
  period: string
  category: Exclude<ProjectCategory, 'all'>
  tags: string[]
  githubUrl?: string
  demoUrl?: string
  color: string
}

export const projects: Project[] = [
  {
    id: 'ecommerce',
    title: 'E-Commerce 플랫폼',
    summary: '대용량 상품 카탈로그와 실시간 재고 관리를 지원하는 쇼핑몰',
    description:
      'Next.js 14 App Router 기반으로 개발한 B2C 쇼핑몰 플랫폼입니다. 서버 컴포넌트를 적극 활용해 초기 로딩 속도를 개선하고, Supabase Realtime으로 재고 변동을 실시간 반영합니다.',
    features: [
      '상품 무한 스크롤 목록 + 카테고리/필터링',
      '장바구니, 위시리스트 실시간 동기화',
      '토스페이먼츠 결제 연동',
      '관리자 대시보드 (판매/재고 통계)',
    ],
    contribution: '단독 개발 (풀스택)',
    outcome: 'LCP 2.1초 → 0.8초 개선, 구글 Performance 점수 94점',
    period: '2024.06 ~ 2024.09',
    category: 'personal',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    githubUrl: 'https://github.com/kimgaebal/ecommerce',
    demoUrl: 'https://ecommerce-demo.vercel.app',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'dashboard',
    title: 'Analytics Dashboard',
    summary: '데이터 시각화 기반 비즈니스 인텔리전스 대시보드',
    description:
      '스타트업 내부 팀과 협업하여 개발한 실시간 데이터 분석 대시보드입니다. Chart.js와 React Query를 결합해 5초 주기 자동 갱신 및 드릴다운 분석 기능을 제공합니다.',
    features: [
      '실시간 KPI 카드 (매출, DAU, 전환율)',
      '인터랙티브 차트 (선형, 막대, 파이)',
      '기간별 필터 및 CSV 내보내기',
      '역할 기반 접근 제어 (RBAC)',
    ],
    contribution: '팀 개발 (FE 담당, 3인)',
    outcome: '보고서 작성 시간 70% 단축, 팀원 만족도 4.8/5.0',
    period: '2024.01 ~ 2024.04',
    category: 'team',
    tags: ['React', 'TypeScript', 'Chart.js', 'React Query'],
    githubUrl: 'https://github.com/kimgaebal/analytics-dashboard',
    color: 'from-violet-500 to-purple-500',
  },
  {
    id: 'landing',
    title: '스타트업 랜딩 페이지',
    summary: '전환율 최적화에 집중한 SaaS 제품 소개 페이지',
    description:
      'SaaS 기업 외주 프로젝트로, A/B 테스트와 히트맵 분석을 통해 CTA 배치를 최적화한 랜딩 페이지입니다. Framer Motion으로 스크롤 기반 애니메이션을 구현했습니다.',
    features: [
      'Hero → 기능 소개 → 가격 → CTA 구조',
      'Framer Motion 스크롤 트리거 애니메이션',
      'Vercel Analytics로 사용자 행동 추적',
      '다국어 지원 (ko/en)',
    ],
    contribution: '외주 단독 개발',
    outcome: '회원가입 전환율 3.2% → 7.8% 향상',
    period: '2023.10 ~ 2023.11',
    category: 'freelance',
    tags: ['Next.js', 'Framer Motion', 'TypeScript'],
    demoUrl: 'https://saas-landing-demo.vercel.app',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    id: 'devblog',
    title: '기술 블로그 플랫폼',
    summary: 'MDX 기반 개발자 블로그 + CMS 통합 플랫폼',
    description:
      'Contentlayer와 MDX를 활용한 정적 블로그 플랫폼입니다. ISR로 새 글 발행 즉시 배포 없이 페이지가 갱신되며, 전문 검색과 태그 필터링을 지원합니다.',
    features: [
      'MDX 마크다운 + 코드 하이라이팅',
      '전문 검색 (Fuse.js)',
      '다크 모드, 태그 필터링',
      'RSS 피드, 사이트맵 자동 생성',
    ],
    contribution: '단독 개발',
    outcome: '월 방문자 2,000명, Google Search Console 평균 노출 5위',
    period: '2023.06 ~ 진행 중',
    category: 'personal',
    tags: ['Next.js', 'MDX', 'Contentlayer', 'Tailwind CSS'],
    githubUrl: 'https://github.com/kimgaebal/devblog',
    demoUrl: 'https://kimgaebal-blog.vercel.app',
    color: 'from-orange-500 to-amber-500',
  },
]

export interface CareerItem {
  id: string
  company: string
  role: string
  period: string
  current: boolean
  tasks: string[]
}

export const careers: CareerItem[] = [
  {
    id: 'company-a',
    company: '테크스타트업 A사',
    role: 'Frontend Engineer',
    period: '2022.03 ~ 현재',
    current: true,
    tasks: [
      'React → Next.js 14 마이그레이션 주도, 번들 크기 45% 절감',
      '디자인 시스템 구축 (60+ 컴포넌트, Storybook 문서화)',
      '코어 웹 바이탈 개선: LCP 3.4s → 1.1s, CLS 0.23 → 0.05',
      'FE 코드 리뷰 프로세스 도입 및 팀 온보딩 가이드 작성',
      'A/B 테스트 플랫폼 연동으로 가입 전환율 22% 개선',
    ],
  },
  {
    id: 'company-b',
    company: '에이전시 B사',
    role: 'Web Developer',
    period: '2020.07 ~ 2022.02',
    current: false,
    tasks: [
      'React 기반 관리자 대시보드 10개 이상 납품',
      '크로스 브라우저 호환성 이슈 해결 (IE11 포함)',
      'REST API 연동 및 상태 관리 (Redux → Zustand 전환)',
      '퍼블리셔와의 협업으로 Figma 디자인 100% 구현',
    ],
  },
]

export interface Education {
  school: string
  major: string
  period: string
  degree: string
}

export const educations: Education[] = [
  {
    school: '한국대학교',
    major: '컴퓨터공학과',
    period: '2016.03 ~ 2020.02',
    degree: '학사',
  },
]

export interface Certificate {
  name: string
  issuer: string
  date: string
}

export const certificates: Certificate[] = [
  { name: '정보처리기사', issuer: '한국산업인력공단', date: '2020.06' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2022.09' },
]
