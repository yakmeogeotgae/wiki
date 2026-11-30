import { defineConfig } from 'vitepress'
import { existsSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { readPolicies } from './policies.mjs'
import { policyLinks } from './policy-links.mjs'
import { policyBlocks } from './policy-blocks.mjs'

const sidebar = [
  // 어느 문서를 읽든 바로 열 수 있게 묶음 밖에 둔다
  { text: '용어집', link: '/glossary' },
  {
    text: '회사',
    collapsed: true,
    items: [
      { text: '팀 소개', link: '/company/about' },
      { text: '조직', link: '/company/organization' },
    ],
  },
  {
    text: '서비스',
    collapsed: true,
    items: [
      { text: '서비스 소개', link: '/service/intro' },
      { text: '사용 시나리오', link: '/service/scenarios' },
    ],
  },
  {
    text: '정책서',
    collapsed: true,
    items: [
      { text: '개요와 번호 규칙', link: '/policy/' },
      { text: '회원 · MEM', link: '/policy/member' },
      { text: '가족 · FAM', link: '/policy/family' },
      { text: '반려동물 · PET', link: '/policy/pet' },
      { text: '약과 처방 · RX', link: '/policy/prescription' },
      { text: '복용 · DOSE', link: '/policy/dose' },
      { text: '알림 · NOTI', link: '/policy/notification' },
    ],
  },
  {
    text: '기능 명세',
    collapsed: true,
    items: [
      { text: '목록과 시작 조건', link: '/features/' },
      { text: '1. 회원과 로그인', link: '/features/member-login' },
      { text: '2. 가족', link: '/features/family' },
      { text: '3. 반려동물', link: '/features/pet' },
      { text: '4. 약과 처방', link: '/features/prescription' },
      { text: '5. 복용', link: '/features/dose' },
      { text: '6. 알림', link: '/features/notification' },
    ],
  },
  {
    text: '화면 설계',
    collapsed: true,
    items: [
      { text: '화면 목록과 이동', link: '/screens/' },
      { text: '시작하기', link: '/screens/onboarding' },
      { text: '오늘', link: '/screens/home' },
      { text: '약', link: '/screens/medication' },
      { text: '이력과 가족', link: '/screens/history-family' },
    ],
  },
  {
    text: '결정과 기록',
    collapsed: true,
    items: [
      { text: '결정 기록', link: '/decisions/log' },
      { text: '미정 목록', link: '/decisions/open' },
      { text: '기존 기획 대조', link: '/decisions/legacy' },
      { text: '갱신 기록', link: '/changelog' },
    ],
  },
  { text: '도움말', collapsed: true, items: [{ text: '적는 법', link: '/guide' }] },
]

export default defineConfig({
  lang: 'ko-KR',
  title: '약먹었개 위키',
  description: '반려동물의 약 복용을 가족이 함께 기록한다',
  base: '/wiki/',
  cleanUrls: true,
  // 마지막 수정 시각은 Git 이력에서 읽으므로 저장소일 때만 켠다
  lastUpdated: existsSync('.git'),
  srcExclude: ['README.md'],
  markdown: {
    config: (md) => md.use(policyLinks).use(policyBlocks),
    anchor: {
      // 기본값은 한글을 자모로 나눈다(NFD). 링크와 CSS 선택자가 맞게 NFC로 만든다.
      slugify: (s) => s.normalize('NFC').trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, ''),
    },
  },
  // 개발에서 읽는 정책 목록. 사이트의 정책서와 같은 원본에서 만든다
  buildEnd(siteConfig) {
    const policies = readPolicies(siteConfig.srcDir)
    writeFileSync(path.join(siteConfig.outDir, 'policies.json'), JSON.stringify({ policies }, null, 2) + '\n')
  },
  head: [['link', { rel: 'icon', href: '/wiki/logo.png' }]],
  themeConfig: {
    logo: '/logo.png',
    siteTitle: '약먹었개 위키',
    nav: [
      { text: '서비스', link: '/service/intro', activeMatch: '^/(service|company)' },
      { text: '정책서', link: '/policy/', activeMatch: '^/policy/' },
      { text: '기능 명세', link: '/features/', activeMatch: '^/features/' },
      { text: '화면 설계', link: '/screens/', activeMatch: '^/screens/' },
      { text: '결정 기록', link: '/decisions/log', activeMatch: '^/(decisions|changelog)' },
      { text: '용어집', link: '/glossary', activeMatch: '^/glossary' },
    ],
    sidebar,
    socialLinks: [{ icon: 'github', link: 'https://github.com/yakmeogeotgae/wiki' }],
    editLink: {
      pattern: 'https://github.com/yakmeogeotgae/wiki/edit/main/:path',
      text: 'GitHub에서 수정하기',
    },
    outline: { level: [2, 3], label: '이 페이지에서' },
    docFooter: { prev: '이전', next: '다음' },
    lastUpdated: { text: '마지막 수정', formatOptions: { dateStyle: 'long' } },
    darkModeSwitchLabel: '화면 모드',
    lightModeSwitchTitle: '라이트 모드로 바꾸기',
    darkModeSwitchTitle: '다크 모드로 바꾸기',
    sidebarMenuLabel: '메뉴',
    returnToTopLabel: '맨 위로',
    notFound: {
      title: '페이지를 찾을 수 없어요',
      quote: '주소를 다시 확인해 주세요.',
      linkText: '첫 화면으로',
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '검색', buttonAriaLabel: '검색' },
          modal: {
            noResultsText: '검색 결과가 없어요',
            resetButtonTitle: '지우기',
            backButtonTitle: '닫기',
            displayDetails: '자세히 보기',
            footer: { selectText: '선택', navigateText: '이동', closeText: '닫기' },
          },
        },
      },
    },
  },
})
