<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import '@fontsource/jua/index.css'

const asset = (file) => withBase(`/intro/${file}`)

const marquee = ['약 먹였어?', '먹였어요', '이미 누나가 기록했어요', '콩이 약 챙겨 주세요', '8시에 먹일 약이 3개 있어요', '오늘 다 챙겼어요']

const story = [
  ['우리에게는 가족, 친구, 일이 있지만', '반려동물에게는 우리가 전부예요.'],
  ['늦게 들어와도, 바빠서 못 놀아줘도', '아무 조건 없이 꼬리를 흔들며 우리를 반겨요.'],
  ['그리고 반려동물의 시간은 우리보다 훨씬 빠르게 흘러요.', '우리에게는 평범한 하루가, 반려동물에게는 더없이 긴 시간일지 몰라요.'],
  ['아파도 아프다고 말하지 못하고, 약을 챙겨달라고 하지도 못해요.', '그러니 귀찮은 날에도, 바쁜 날에도 우리가 챙겨야 해요.'],
]

const audiences = [
  { art: ['member_sun', 'member_flower', 'member_leaf'], tone: 'coral', title: '여럿이 함께 돌보는 가족', text: '먹였는지 기억에 기대지 않고 함께 확인하고 싶어요.' },
  { art: ['member_cloud', 'pet_dog1'], tone: 'blue', title: '떨어져 사는 가족', text: '곁에 없어도 오늘 약을 먹었는지 알고 싶어요.' },
  { art: ['mascot_happy'], tone: 'yellow', title: '매일 약을 챙기는 보호자', text: '귀 약, 눈 약처럼 챙길 약이 있어요.' },
  { art: ['pet_dog2', 'pet_cat1', 'pet_cat2'], tone: 'green', title: '여러 반려동물을 키우는 집', text: '반려동물마다 약을 따로 관리해야 해요.' },
]

// 앱 시안(780x1688)에서 보여 줄 영역 [x, y, 너비, 높이]. 다크 시안은 위치가 다르면 darkY를 쓴다
const shots = {
  history: { box: [0, 920, 780, 600], alt: '누가 몇 시에 먹였는지 남은 기록' },
  missed: { box: [24, 490, 732, 464], darkY: 542, alt: '놓친 약과 잔소리, 먹였어요 버튼' },
  already: { box: [58, 575, 664, 538], alt: '이미 누나가 기록했어요 안내' },
  calendar: { src: 'history', box: [0, 170, 780, 400], alt: '모두 챙긴 날과 놓친 날이 보이는 기록 달력' },
}

const features = [
  { tone: 'coral', shot: 'history', sticker: 'member_sun', tag: '함께 기록', title: ['먹였는지', '기억 안 나도 돼요'], text: '약을 먹이고 기록하면 누가 언제 먹였는지 남고, 가족에게 알림이 가요.' },
  { tone: 'yellow', shot: 'missed', sticker: 'mascot_sad_sticker', tag: '놓침과 잔소리', title: ['깜빡해도', '놓치지 않게'], text: '약을 먹이지 않으면 가족 모두에게 알려요. 서로 잔소리를 보낼 수도 있어요.' },
  { tone: 'blue', shot: 'already', sticker: 'member_flower', tag: '중복 방지', title: ['두 번', '먹이지 않게'], text: '두 사람이 거의 동시에 기록해도 먼저 남긴 기록만 남고, 누가 먼저 기록했는지 알려줘요.' },
  { tone: 'green', shot: 'calendar', sticker: 'pet_cat1', tag: '기록 달력', title: ['지난 기록도', '한눈에'], text: '기록 달력에서 날짜별로 먹였는지 확인해요.' },
]

const frame = ({ box: [, , w, h] }) => ({ aspectRatio: `${w} / ${h}`, '--ratio': w / h })
// margin의 %는 감싼 상자의 너비가 기준이다
const crop = ({ box: [x, y, w] }) => ({ width: `${(780 / w) * 100}%`, marginLeft: `${(-x / w) * 100}%`, marginTop: `${(-y / w) * 100}%` })
const image = (key, dark) => asset(`${shots[key].src ?? key}${dark ? '-dark' : ''}.png`)
const darkBox = ({ box: [x, y, w], darkY }) => ({ box: [x, darkY ?? y, w] })

// 눌러 보는 예시
const given = ref(false)
const paws = [
  { x: -150, y: -70, r: -30 }, { x: -96, y: -128, r: -12 }, { x: -20, y: -150, r: 8 },
  { x: 66, y: -132, r: 20 }, { x: 138, y: -84, r: 34 }, { x: 160, y: -4, r: 48 },
]

// 화면에 들어올 때 나타나는 효과. 스크립트가 없으면 처음부터 모두 보인다
const root = ref(null)
let observer
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('shown')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  for (const el of root.value.querySelectorAll('.reveal')) observer.observe(el)
  root.value.classList.add('animate')
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="root" class="si">
    <!-- 첫 화면 -->
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-text">
          <p class="badge"><i />2027년 1월 출시 예정</p>
          <h1>"약 먹였어?"<br />이제 안 물어봐도 돼요</h1>
          <p class="hero-lead">강아지도 고양이도, 약 복용을 가족이 함께 기록해요.<br />누가 언제 먹였는지 모두가 바로 알 수 있어요.</p>
          <div class="actions">
            <a class="btn btn-white" href="#how">어떻게 도와주나요</a>
            <a class="btn btn-ghost" href="#try">눌러 보기</a>
          </div>
        </div>

        <div class="hero-art">
          <div class="phone back">
            <img class="light" :src="asset('history.png')" alt="" />
            <img class="dark-only" :src="asset('history-dark.png')" alt="" />
          </div>
          <div class="phone front">
            <img class="light" :src="asset('home.png')" alt="오늘 화면: 오늘 6개 중 3개를 챙겼어요" />
            <img class="dark-only" :src="asset('home-dark.png')" alt="오늘 화면: 오늘 6개 중 3개를 챙겼어요" />
          </div>
          <div class="chip chip-top">
            <img :src="asset('member_sun.svg')" alt="" />
            <span><small>콩이네 · 지금</small><b>누나가 콩이 심장약을 먹였어요</b></span>
          </div>
          <div class="chip chip-bottom">
            <img :src="asset('mascot_happy.svg')" alt="" />
            <span><small>콩이네</small><b>8시에 먹일 약이 3개 있어요</b></span>
          </div>
          <img class="sticker dog" :src="asset('pet_dog1.svg')" alt="" />
          <img class="sticker cat" :src="asset('pet_cat1.svg')" alt="" />
        </div>
      </div>
      <svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40C240 90 480 90 720 55S1200 0 1440 40V90H0Z" />
      </svg>
    </section>

    <!-- 흐르는 배너 -->
    <div class="marquee" aria-hidden="true">
      <div class="marquee-track">
        <template v-for="n in 2" :key="n">
          <span v-for="m in marquee" :key="n + m">{{ m }}<img :src="asset('paw.svg')" alt="" /></span>
        </template>
      </div>
    </div>

    <!-- 이야기 -->
    <section class="story">
      <div class="wrap narrow">
        <img class="story-mascot reveal" :src="asset('mascot_sleep.svg')" alt="" />
        <p class="kicker reveal">우리가 전부인 존재</p>
        <p class="story-title reveal">우리에게는 하루의 일부,<br /><em>반려동물에게는 우리가 전부</em>니까</p>
        <p v-for="(lines, i) in story" :key="i" class="stanza reveal">
          <span v-for="line in lines" :key="line">{{ line }}</span>
        </p>
        <p class="story-end reveal">"이따 줘야지" 하고 미룬 한 번이<br />나중에는 <mark>오래 남는 후회</mark>가 될 수 있으니까요.</p>
      </div>
    </section>

    <!-- 만든 이유 -->
    <section class="why">
      <div class="wrap why-grid">
        <div class="why-text reveal">
          <p class="kicker">왜 만들었나요</p>
          <h2>매일 묻던 확인을<br />가족이 함께 쓰는 서비스로</h2>
          <p>저는 자취를 하고, 반려견은 본가에 있어요. 반려견이 아프면서 귀 약, 눈 약처럼 매일 챙겨야 할 것이 생겼어요.</p>
          <p>곁에 없으니 할 수 있는 건 가족에게 매일 물어보는 것뿐이었어요.</p>
          <p>가족도 저도 약을 깜빡하는 일이 많았고, 먹였는지 기억이 안 날 때도 많았어요.</p>
        </div>
        <div class="chat reveal" aria-hidden="true">
          <div class="bubble me">귀 약 넣었어?<br />산책은 시켰어?</div>
          <div class="bubble other">어… 넣었나?<br />기억이 안 나네</div>
          <div class="bubble me">앗, 나도 물어보는 걸 깜빡했었어</div>
          <img :src="asset('pet_dog1.svg')" alt="" />
        </div>
      </div>
    </section>

    <!-- 기능 -->
    <section id="how" class="how">
      <div class="wrap center reveal">
        <p class="kicker">어떻게 도와주나요</p>
        <h2 class="huge">기억에 기대지 않아도<br />괜찮아요</h2>
      </div>

      <div class="wrap features">
        <article v-for="f in features" :key="f.tag" class="feature reveal" :class="f.tone">
          <span class="tag">{{ f.tag }}</span>
          <h3>{{ f.title[0] }} {{ f.title[1] }}</h3>
          <p>{{ f.text }}</p>
          <div class="feature-art">
            <div class="shot" :style="frame(shots[f.shot])">
              <img class="light" :src="image(f.shot)" :style="crop(shots[f.shot])" :alt="shots[f.shot].alt" />
              <img class="dark-only" :src="image(f.shot, true)" :style="crop(darkBox(shots[f.shot]))" :alt="shots[f.shot].alt" />
            </div>
          </div>
          <img class="feature-sticker" :src="asset(f.sticker + '.svg')" alt="" />
        </article>
      </div>
    </section>

    <!-- 눌러 보기 -->
    <section id="try" class="try">
      <div class="wrap center">
        <p class="kicker reveal">눌러 보는 예시</p>
        <h2 class="huge reveal">먹였으면, 한 번만 누르면 돼요</h2>

        <div class="reveal">
          <div class="demo" :class="{ done: given }">
            <img class="demo-mascot" :src="asset(given ? 'mascot_cheer_sticker.svg' : 'mascot_happy_sticker.svg')" alt="" />
            <div class="demo-row">
              <img :src="asset('pet_dog1.svg')" alt="" />
              <span><b>심장약 0.5정</b><small>{{ given ? '콩이 · 먹임' : '콩이 · 오후 8:00' }}</small></span>
              <button type="button" @click="given = !given">{{ given ? '되돌리기' : '먹였어요' }}</button>
            </div>
            <p class="demo-toast" aria-live="polite">{{ given ? '콩이 심장약을 먹였어요. 가족에게 알렸어요' : '' }}</p>
            <template v-if="given">
              <img v-for="(p, i) in paws" :key="i" class="paw" :src="asset('paw.svg')" alt="" :style="{ '--x': p.x + 'px', '--y': p.y + 'px', '--r': p.r + 'deg', '--d': i * 40 + 'ms' }" />
            </template>
          </div>
        </div>
      </div>
    </section>

    <!-- 대상 -->
    <section class="who">
      <div class="wrap">
        <div class="center reveal">
          <p class="kicker">누구를 위한 서비스인가요</p>
          <h2 class="huge">함께 돌보는 모두를 위해</h2>
        </div>
        <div class="cards">
          <div v-for="a in audiences" :key="a.title" class="card reveal" :class="a.tone">
            <div class="card-art">
              <img v-for="file in a.art" :key="file" :src="asset(file + '.svg')" alt="" />
            </div>
            <strong>{{ a.title }}</strong>
            <span>{{ a.text }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 마무리 -->
    <section class="end">
      <div class="wrap center reveal">
        <img class="end-mascot" :src="asset('mascot_cheer_sticker.svg')" alt="" />
        <h2>귀찮은 날에도, 바쁜 날에도<br />함께 챙길 수 있게</h2>
        <p>2027년 1월 출시 예정이에요. 지금 만들고 있어요.</p>
        <!-- 출시하면 스토어 링크로 바꾼다 -->
        <div class="actions">
          <span class="store"><small>1월 출시 예정</small><b>App Store</b></span>
          <span class="store"><small>1월 출시 예정</small><b>Google Play</b></span>
        </div>
        <small class="end-note">이 페이지의 화면은 앱 디자인 시안이에요.</small>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 색은 앱 design/DESIGN.md의 토큰을 따른다. 큰 제목만 둥근 글꼴(Jua)을 쓴다 */
.si {
  --accent: #ff6b57;
  --accent-text: #d9402b;
  --page: #ffffff;
  --soft: #f5f6f8;
  --card: #ffffff;
  --text: #191b22;
  --sub: #5e6472;
  --coral: #fff0ed;
  --yellow: #fff5df;
  --blue: #eef3ff;
  --green: #e6f6ee;
  --display: 'Jua', var(--vp-font-family-base);
  overflow: hidden;
  background: var(--page);
  color: var(--text);
}
:global(.dark .si) {
  --accent-text: #ff7f6b;
  --page: #17181d;
  --soft: #202127;
  --card: #23242b;
  --text: #f3f4f7;
  --sub: #a0a4b2;
  --coral: #3a2622;
  --yellow: #3a3020;
  --blue: #1f2a44;
  --green: #173a2b;
}
.dark-only { display: none; }
:global(.dark .si .light) { display: none; }
:global(.dark .si .dark-only) { display: block; }

.si h1, .si h2, .si h3 { margin: 0; border: 0; padding: 0; font-family: var(--display); font-weight: 400; letter-spacing: -0.01em; font-synthesis: none; }
.si p { margin: 0; }
.wrap { max-width: 960px; margin: 0 auto; padding: 0 24px; }
.wrap.narrow { max-width: 680px; }
.center { text-align: center; }
.kicker { font-size: 13px; font-weight: 800; color: var(--accent-text); margin-bottom: 8px !important; }
.huge { font-size: clamp(26px, 3vw, 34px); line-height: 1.3; }

.actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 24px; }
.center .actions { justify-content: center; }
.btn { display: inline-flex; align-items: center; height: 44px; padding: 0 22px; border-radius: 999px; font-size: 14.5px; font-weight: 750; text-decoration: none; transition: transform 0.2s, box-shadow 0.2s; }
.btn:hover { transform: translateY(-3px); box-shadow: 0 14px 28px -12px rgba(25, 27, 34, 0.45); }
.btn-white { background: #fff; color: #191b22; }
.btn-ghost { background: rgba(255, 255, 255, 0.18); color: #fff; box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.6); }

/* 첫 화면 */
.hero { position: relative; background: var(--accent); color: #fff; padding: 36px 0 70px; }
.hero::before, .hero::after { content: ''; position: absolute; border-radius: 50%; background: rgba(255, 255, 255, 0.1); }
.hero::before { width: 380px; height: 380px; right: -90px; top: -140px; }
.hero::after { width: 220px; height: 220px; left: -100px; bottom: -30px; }
.hero-grid { position: relative; z-index: 1; display: grid; grid-template-columns: 1.05fr 0.95fr; align-items: center; gap: 24px; }
.badge { display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 999px; background: rgba(255, 255, 255, 0.2); font-size: 12.5px; font-weight: 750; }
.badge i { width: 7px; height: 7px; border-radius: 50%; background: #fff; animation: blink 1.6s ease-in-out infinite; }
.si .hero h1 { margin-top: 16px; font-size: clamp(28px, 3.4vw, 40px); line-height: 1.28; white-space: nowrap; color: #fff; }
.hero-lead { margin-top: 16px !important; font-size: 15.5px; line-height: 1.7; font-weight: 500; }

.hero-art { position: relative; height: 420px; }
.phone { position: absolute; overflow: hidden; width: 190px; border: 6px solid #fff; border-radius: 32px; background: #fff; box-shadow: 0 30px 50px -22px rgba(70, 18, 8, 0.55); }
.phone img { display: block; width: 100%; }
.phone img.dark-only { display: none; }
:global(.dark .si .phone img.dark-only) { display: block; }
:global(.dark .si .phone) { border-color: #2e3038; background: #17181d; }
.phone.front { left: 50%; top: 0; margin-left: -55px; transform: rotate(4deg); }
.phone.back { left: 26px; top: 40px; width: 164px; transform: rotate(-9deg); }

.chip { position: absolute; z-index: 2; display: flex; align-items: center; gap: 9px; padding: 8px 14px 8px 8px; border-radius: 18px; background: #fff; color: #191b22; box-shadow: 0 18px 30px -14px rgba(70, 18, 8, 0.55); animation: float 5s ease-in-out infinite; }
.chip img { width: 32px; height: 32px; }
.chip span { display: flex; flex-direction: column; line-height: 1.4; }
.chip small { font-size: 10.5px; color: #7a808c; }
.chip b { font-size: 12px; }
.chip-top { left: 0; top: 14px; }
.chip-bottom { right: -4px; bottom: 50px; animation-delay: -2.5s; }
.sticker { position: absolute; z-index: 2; border: 4px solid #fff; border-radius: 50%; animation: float 6s ease-in-out infinite; }
.sticker.dog { width: 66px; left: 24px; bottom: 16px; animation-delay: -1s; }
.sticker.cat { width: 52px; right: 8px; top: 0; animation-delay: -3.5s; }

.wave { position: absolute; left: 0; bottom: -1px; width: 100%; height: 40px; fill: var(--page); }

/* 흐르는 배너 */
.marquee { overflow: hidden; margin: 4px -20px 0; padding: 10px 0; background: #191b22; color: #fff; transform: rotate(-1deg); }
:global(.dark .si .marquee) { background: #2e3038; }
.marquee-track { display: flex; width: max-content; animation: slide 32s linear infinite; }
.marquee span { display: inline-flex; align-items: center; gap: 24px; padding-right: 24px; font-family: var(--display); font-size: 17px; white-space: nowrap; }
.marquee img { width: 16px; height: 16px; }

/* 이야기 */
.story { padding: 52px 0; text-align: center; }
.story-mascot { width: 76px; margin: 0 auto 10px; }
.story-title { font-family: var(--display); font-size: clamp(23px, 2.8vw, 30px); line-height: 1.45; margin-bottom: 24px !important; }
.story-title em { font-style: normal; color: var(--accent); }
.stanza { display: flex; flex-direction: column; margin-top: 14px !important; font-size: 15px; line-height: 1.7; color: var(--sub); word-break: keep-all; }
.story-end { margin-top: 28px !important; font-family: var(--display); font-size: clamp(19px, 2.2vw, 23px); line-height: 1.65; }
.story-end mark { background: linear-gradient(transparent 58%, rgba(255, 107, 87, 0.35) 58%); color: inherit; }

/* 만든 이유 */
.why { padding: 52px 0; background: var(--soft); }
.why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center; }
.why h2 { font-size: clamp(23px, 2.6vw, 28px); line-height: 1.4; margin-bottom: 16px; }
.why-text p + p, .why-text h2 + p { margin-top: 8px; }
.why-text p:not(.kicker) { font-size: 14.5px; line-height: 1.75; color: var(--sub); word-break: keep-all; }
.chat { position: relative; display: flex; flex-direction: column; gap: 10px; padding: 24px 22px 30px; border-radius: 26px; background: var(--card); box-shadow: 0 24px 46px -30px rgba(25, 27, 34, 0.35); }
.bubble { max-width: 80%; padding: 10px 15px; border-radius: 18px; font-size: 14.5px; line-height: 1.55; font-weight: 500; }
.bubble.me { align-self: flex-end; background: var(--accent); color: #fff; border-bottom-right-radius: 5px; }
.bubble.other { align-self: flex-start; background: var(--soft); border-bottom-left-radius: 5px; }
.chat img { position: absolute; width: 60px; left: -18px; bottom: -20px; border: 4px solid var(--card); border-radius: 50%; }

/* 기능 */
.how { padding: 56px 0; }
.features { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 28px; }
.feature { position: relative; display: flex; flex-direction: column; align-items: flex-start; padding: 24px 24px 26px; border-radius: 26px; }
.feature.coral { background: var(--coral); }
.feature.yellow { background: var(--yellow); }
.feature.blue { background: var(--blue); }
.feature.green { background: var(--green); }
.tag { padding: 5px 11px; border-radius: 999px; background: var(--card); color: var(--accent-text); font-size: 12px; font-weight: 800; }
.si .feature h3 { margin: 12px 0 8px; font-size: clamp(20px, 2.3vw, 24px); line-height: 1.35; }
.feature p { font-size: 14px; line-height: 1.7; color: var(--sub); word-break: keep-all; }
.feature-art { display: flex; flex: 1; align-items: center; justify-content: center; width: 100%; margin-top: 18px; }
.shot { overflow: hidden; width: min(100%, calc(var(--ratio) * 200px)); border-radius: 18px; background: var(--page); box-shadow: 0 22px 36px -22px rgba(25, 27, 34, 0.4); transition: transform 0.35s; }
.shot:hover { transform: scale(1.03); }
.shot img { display: block; max-width: none; }
.shot img.dark-only { display: none; }
:global(.dark .si .shot img.dark-only) { display: block; }
.feature-sticker { position: absolute; width: 54px; right: 16px; top: 14px; filter: drop-shadow(0 8px 10px rgba(25, 27, 34, 0.18)); animation: float 6s ease-in-out infinite; }

/* 눌러 보기 */
.try { padding: 56px 0; background: var(--soft); }
.demo { position: relative; max-width: 420px; margin: 72px auto 0; padding: 48px 16px 8px; border-radius: 28px; background: var(--card); text-align: left; transition: background 0.2s; }
.demo.done { background: var(--green); }
.demo-mascot { position: absolute; width: 100px; left: 50%; top: -62px; margin-left: -50px; }
.done .demo-mascot { animation: pop 0.5s ease-out; }
.demo-row { display: flex; align-items: center; gap: 11px; padding: 12px; border-radius: 18px; background: var(--soft); }
.demo-row > img { width: 40px; height: 40px; }
.demo-row span { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.demo-row b { font-size: 15px; }
.demo-row small { font-size: 12.5px; color: var(--sub); }
.demo-row button { flex: none; height: 40px; padding: 0 16px; border-radius: 12px; background: var(--accent); color: #fff; font-size: 14.5px; font-weight: 750; cursor: pointer; transition: transform 0.08s; }
.demo-row button:active { transform: scale(0.94); }
.done .demo-row button { background: var(--card); color: var(--sub); }
.demo-toast { min-height: 34px; display: grid; place-items: center; font-size: 13px; font-weight: 700; text-align: center; }
.paw { position: absolute; left: 50%; top: 50%; width: 24px; margin: -12px 0 0 -12px; pointer-events: none; opacity: 0; animation: burst 0.9s var(--d) ease-out forwards; }

/* 대상 */
.who { padding: 56px 0; }
.cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-top: 28px; }
.card { display: flex; flex-direction: column; gap: 6px; padding: 10px 10px 20px; border-radius: 22px; background: var(--soft); }
.card-art { display: flex; justify-content: center; align-items: center; height: 100px; margin-bottom: 8px; border-radius: 15px; }
.card.coral .card-art { background: var(--coral); }
.card.blue .card-art { background: var(--blue); }
.card.yellow .card-art { background: var(--yellow); }
.card.green .card-art { background: var(--green); }
.card-art img { width: 46px; height: 46px; margin: 0 -5px; border-radius: 50%; transition: transform 0.3s; }
.card-art img:only-child { width: 74px; height: 74px; border-radius: 0; }
.card:hover .card-art img { transform: translateY(-6px) rotate(-6deg); }
.card strong { padding: 0 8px; font-family: var(--display); font-weight: 400; font-size: 16px; line-height: 1.45; word-break: keep-all; }
.card span { padding: 0 8px; font-size: 13px; line-height: 1.65; color: var(--sub); word-break: keep-all; }

/* 마무리 */
.end { padding: 48px 0 32px; background: var(--accent); color: #fff; }
.end-mascot { width: 96px; margin: 0 auto 12px; animation: float 5s ease-in-out infinite; }
.si .end h2 { font-size: clamp(24px, 3vw, 32px); line-height: 1.4; color: #fff; }
.end p { margin-top: 10px; font-size: 15px; font-weight: 500; }
.store { display: flex; flex-direction: column; justify-content: center; min-width: 150px; height: 52px; border-radius: 14px; box-shadow: inset 0 0 0 1.5px rgba(255, 255, 255, 0.6); background: rgba(255, 255, 255, 0.14); line-height: 1.3; cursor: default; }
.store small { font-size: 11px; font-weight: 500; opacity: 0.85; }
.store b { font-size: 16px; }
.end-note { display: block; margin-top: 28px; font-size: 12px; opacity: 0.85; }

/* 나타나는 효과 */
.animate .reveal { opacity: 0; translate: 0 36px; transition: opacity 0.6s ease-out, translate 0.6s ease-out; }
.animate .reveal.shown { opacity: 1; translate: 0 0; }

@keyframes float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -12px; } }
@keyframes blink { 50% { opacity: 0.3; } }
@keyframes slide { to { transform: translateX(-50%); } }
@keyframes pop { 0% { scale: 0.85; } 60% { scale: 1.12; } 100% { scale: 1; } }
@keyframes burst {
  0% { opacity: 0; transform: translate(0, 0) rotate(0) scale(0.4); }
  35% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(var(--r)) scale(1.1); }
}

/* 좁은 화면 */
@media (max-width: 760px) {
  .hero-grid, .why-grid, .features { grid-template-columns: 1fr; }
  .hero { padding-top: 32px; }
  .hero-art { width: 100%; max-width: 360px; margin: 0 auto; }
  .why-grid { gap: 40px; }
  .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 480px) {
  .si .hero h1 { white-space: normal; }
  .cards { grid-template-columns: 1fr; }
  .chip-top { top: -4px; }
  .sticker.cat { display: none; }
  .feature-sticker { width: 42px; }
  .demo-row > img { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .si *, .si *::before, .si *::after { animation: none !important; transition: none !important; }
  .animate .reveal { opacity: 1; translate: none; }
  .paw { display: none; }
}
</style>
