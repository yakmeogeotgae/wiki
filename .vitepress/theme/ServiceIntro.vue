<script setup>
import { withBase } from 'vitepress'

const story = [
  ['우리에게는 가족, 친구, 일이 있지만', '반려동물에게는 우리가 전부예요.'],
  ['늦게 들어와도, 바빠서 못 놀아줘도', '아무 조건 없이 꼬리를 흔들며 우리를 반겨요.'],
  ['그리고 반려동물의 시간은 우리보다 훨씬 빠르게 흘러요.', '우리에게는 평범한 하루가, 반려동물에게는 더없이 긴 시간일지 몰라요.'],
  ['아파도 아프다고 말하지 못하고, 약을 챙겨달라고 하지도 못해요.', '그러니 귀찮은 날에도, 바쁜 날에도 우리가 챙겨야 해요.'],
]

const audiences = [
  { icon: 'family', title: '여럿이 함께 돌보는 가족', text: '먹였는지 기억에 기대지 않고 함께 확인하고 싶어요.' },
  { icon: 'distance', title: '떨어져 사는 가족', text: '곁에 없어도 오늘 약을 먹었는지 알고 싶어요.' },
  { icon: 'pill', title: '매일 약을 챙기는 보호자', text: '귀 약, 눈 약처럼 챙길 약이 있어요.' },
  { icon: 'paw', title: '여러 반려동물을 키우는 집', text: '반려동물마다 약을 따로 관리해야 해요.' },
]

// 2026년 11월. 월요일부터 시작하면 1일(일) 앞에 빈 칸이 6개다. 1: 다 먹음, 2: 놓친 약, 3: 오늘
const calendar = [
  ...Array(6).fill({ day: '', state: 0 }),
  ...Array.from({ length: 30 }, (_, i) => ({ day: i + 1, state: i === 29 ? 3 : [7, 16, 24].includes(i) ? 2 : 1 })),
]
</script>

<template>
  <div class="si">
    <!-- 첫 화면 -->
    <section class="si-hero">
      <div class="si-hero-text">
        <img class="si-logo" :src="withBase('/logo.png')" alt="약먹었개 앱 아이콘" />
        <p class="si-eyebrow">약먹었개</p>
        <h1>반려동물의 약 복용을<br />가족이 함께 기록해요</h1>
        <p class="si-lead">우리에게는 하루의 일부,<br />반려동물에게는 우리가 전부니까</p>
        <div class="si-actions">
          <a class="si-btn si-btn-primary" href="#how">어떻게 도와주나요</a>
          <a class="si-btn" href="https://github.com/yakmeogeotgae" target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>

      <div class="si-phone" aria-label="오늘 화면 예시">
        <div class="si-phone-bar"><span>9:41</span><span class="si-notch" /><span>● ● ●</span></div>
        <p class="si-phone-date">오늘</p>
        <div class="si-summary">
          <div>
            <strong>2 / 3</strong>
            <span>오늘 먹였어요</span>
          </div>
          <div class="si-progress"><i style="width: 66%" /></div>
        </div>
        <ul class="si-doses">
          <li class="done">
            <span class="si-check">✓</span>
            <div><b>귀 약</b><small>오전 8:00 · 누나가 8:02에 먹였어요</small></div>
          </li>
          <li class="done">
            <span class="si-check">✓</span>
            <div><b>결석 약</b><small>오전 8:00 · 아빠가 8:15에 먹였어요</small></div>
          </li>
          <li class="now">
            <span class="si-dot" />
            <div><b>눈 약</b><small>오후 1:00</small></div>
            <button type="button" tabindex="-1">먹였어요</button>
          </li>
        </ul>
      </div>
    </section>

    <!-- 이야기 -->
    <section class="si-story">
      <p class="si-kicker">우리가 전부인 존재</p>
      <div class="si-stanzas">
        <p v-for="(lines, i) in story" :key="i">
          <span v-for="line in lines" :key="line">{{ line }}</span>
        </p>
      </div>
      <p class="si-story-end">
        "이따 줘야지" 하고 미룬 한 번이<br />나중에는 오래 남는 후회가 될 수 있으니까요.
      </p>
    </section>

    <!-- 만든 이유 -->
    <section class="si-why">
      <div class="si-why-text">
        <p class="si-kicker">왜 만들었나요</p>
        <h2>매일 묻던 확인을<br />가족이 함께 쓰는 서비스로</h2>
        <p>저는 자취를 하고, 반려견은 본가에 있어요. 반려견이 아프면서 귀 약, 눈 약처럼 매일 챙겨야 할 것이 생겼어요.</p>
        <p>곁에 없으니 할 수 있는 건 가족에게 매일 물어보는 것뿐이었어요.</p>
        <p>가족도 저도 약을 깜빡하는 일이 많았고, 먹였는지 기억이 안 날 때도 많았어요.</p>
      </div>
      <div class="si-chat" aria-hidden="true">
        <div class="si-bubble me">귀 약 넣었어?<br />산책은 시켰어?</div>
        <div class="si-bubble other">어… 넣었나?<br />기억이 안 나네</div>
        <div class="si-bubble me">앗, 나도 물어보는 걸 깜빡했었어</div>
      </div>
    </section>

    <!-- 대상 -->
    <section class="si-block">
      <p class="si-kicker">누구를 위한 서비스인가요</p>
      <h2>함께 돌보는 모두를 위해</h2>
      <div class="si-audience">
        <div v-for="a in audiences" :key="a.title" class="si-card">
          <svg viewBox="0 0 24 24" class="si-icon" aria-hidden="true">
            <template v-if="a.icon === 'family'">
              <circle cx="8" cy="8" r="3" /><circle cx="16.5" cy="9" r="2.5" />
              <path d="M2.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6" /><path d="M13.5 15.2c.9-.8 1.9-1.2 3-1.2 2.5 0 4.5 2.3 4.5 5.2" />
            </template>
            <template v-else-if="a.icon === 'distance'">
              <path d="M3 11l5-4 5 4v8H3z" /><path d="M6.5 19v-4h3v4" />
              <circle cx="18" cy="8" r="2.5" /><path d="M18 21s-4-4.4-4-8a4 4 0 0 1 8 0c0 3.6-4 8-4 8z" opacity=".0" />
              <path d="M15 20c0-2 1.3-3.5 3-3.5s3 1.5 3 3.5" />
            </template>
            <template v-else-if="a.icon === 'pill'">
              <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)" />
              <path d="M10 7.2l3.9 5.5" />
            </template>
            <template v-else>
              <circle cx="6" cy="10" r="1.8" /><circle cx="10" cy="6.5" r="1.8" /><circle cx="14" cy="6.5" r="1.8" /><circle cx="18" cy="10" r="1.8" />
              <path d="M12 11.5c-3 0-5.5 3.2-5.5 5.6 0 1.6 1.3 2.4 2.8 2.4 1.2 0 1.8-.6 2.7-.6s1.5.6 2.7.6c1.5 0 2.8-.8 2.8-2.4 0-2.4-2.5-5.6-5.5-5.6z" />
            </template>
          </svg>
          <strong>{{ a.title }}</strong>
          <span>{{ a.text }}</span>
        </div>
      </div>
    </section>

    <!-- 기능 -->
    <section id="how" class="si-block">
      <p class="si-kicker">어떻게 도와주나요</p>
      <h2>기억에 기대지 않아도 괜찮아요</h2>

      <div class="si-features">
        <div class="si-feature">
          <div class="si-feature-text">
            <span class="si-num">01</span>
            <h3>먹였는지 기억 안 나도 돼요</h3>
            <p>약을 먹이고 기록하면 누가 언제 먹였는지 남고, 가족에게 알림이 가요.</p>
          </div>
          <div class="si-visual">
            <div class="si-toast">
              <img :src="withBase('/logo.png')" alt="" />
              <div><small>약먹었개 · 지금</small><b>누나가 귀 약을 먹였어요</b></div>
            </div>
            <div class="si-toast faded">
              <img :src="withBase('/logo.png')" alt="" />
              <div><small>약먹었개 · 3시간 전</small><b>아빠가 결석 약을 먹였어요</b></div>
            </div>
          </div>
        </div>

        <div class="si-feature">
          <div class="si-feature-text">
            <span class="si-num">02</span>
            <h3>깜빡해도 놓치지 않게</h3>
            <p>약을 먹이지 않으면 가족 모두에게 알려요. 늦게라도 먹였다면 몇 시의 약을 지금 먹였는지 알려줘요.</p>
          </div>
          <div class="si-visual">
            <div class="si-missed">
              <small>아직 안 먹였어요</small>
              <b>눈 약 · 오후 1:00</b>
              <div class="si-missed-actions"><span>잔소리하기</span><span class="primary">내가 먹였어요</span></div>
            </div>
          </div>
        </div>

        <div class="si-feature">
          <div class="si-feature-text">
            <span class="si-num">03</span>
            <h3>두 번 먹이지 않게</h3>
            <p>두 사람이 거의 동시에 기록해도 먼저 남긴 기록만 남고, 누가 먼저 기록했는지 알려줘요.</p>
          </div>
          <div class="si-visual">
            <div class="si-sheet">
              <span class="si-sheet-handle" />
              <span class="si-sheet-icon">!</span>
              <b>이미 누나가 기록했어요</b>
              <small>귀 약 · 오전 8:02</small>
              <span class="si-sheet-btn">확인</span>
            </div>
          </div>
        </div>

        <div class="si-feature">
          <div class="si-feature-text">
            <span class="si-num">04</span>
            <h3>지난 기록도 한눈에</h3>
            <p>기록 달력에서 날짜별로 먹였는지 확인해요.</p>
          </div>
          <div class="si-visual">
            <div class="si-calendar">
              <div class="si-cal-head"><b>11월</b><span>‹ ›</span></div>
              <div class="si-cal-grid">
                <span v-for="d in ['월', '화', '수', '목', '금', '토', '일']" :key="d" class="w">{{ d }}</span>
                <span v-for="(c, i) in calendar" :key="i" :class="['d', 's' + c.state]">{{ c.day }}</span>
              </div>
              <div class="si-cal-legend"><span><i class="s1" />다 먹였어요</span><span><i class="s2" />놓친 약</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 마무리 -->
    <section class="si-end">
      <img class="si-logo small" :src="withBase('/logo.png')" alt="" />
      <h2>지금 만들고 있어요</h2>
      <p>귀찮은 날에도, 바쁜 날에도 함께 챙길 수 있게.</p>
      <div class="si-actions center">
        <a class="si-btn si-btn-primary" href="https://github.com/yakmeogeotgae" target="_blank" rel="noreferrer">GitHub에서 보기</a>
      </div>
      <p class="si-caption">이 페이지의 화면은 이해를 돕기 위한 예시예요.</p>
    </section>
  </div>
</template>

<style scoped>
.si { max-width: 1080px; margin: 0 auto; padding: 0 24px 96px; color: var(--vp-c-text-1); }
.si h1, .si h2, .si h3 { margin: 0; border: 0; padding: 0; letter-spacing: -0.03em; }
.si p { margin: 0; }
.si-kicker { font-size: 14px; font-weight: 650; color: var(--vp-c-text-3); margin-bottom: 14px !important; }
.si-block h2, .si-why h2, .si-end h2 { font-size: clamp(26px, 4vw, 36px); line-height: 1.3; font-weight: 750; }

/* 버튼 */
.si-actions { display: flex; gap: 10px; margin-top: 32px; flex-wrap: wrap; }
.si-actions.center { justify-content: center; }
.si-btn { display: inline-flex; align-items: center; height: 46px; padding: 0 22px; border-radius: 999px; font-size: 15px; font-weight: 650; text-decoration: none; color: var(--vp-c-text-1); background: var(--vp-c-bg-soft); transition: opacity 0.15s; }
.si-btn:hover { opacity: 0.8; }
.si-btn-primary { background: var(--vp-c-text-1); color: var(--vp-c-bg); }

/* 첫 화면 */
.si-hero { display: grid; grid-template-columns: 1.1fr 0.9fr; align-items: center; gap: 48px; padding: 72px 0 96px; }
.si-logo { width: 64px; height: 64px; border-radius: 16px; margin-bottom: 22px; }
.si-logo.small { width: 52px; height: 52px; border-radius: 13px; margin: 0 auto 20px; display: block; }
.si-eyebrow { font-size: 15px; font-weight: 700; color: var(--vp-c-text-3); margin-bottom: 10px !important; }
.si-hero h1 { font-size: clamp(34px, 5.4vw, 54px); line-height: 1.22; font-weight: 800; }
.si-lead { margin-top: 22px !important; font-size: clamp(17px, 2vw, 20px); line-height: 1.7; color: var(--vp-c-text-2); }

/* 휴대폰 */
.si-phone { justify-self: center; width: 300px; padding: 14px 16px 22px; border-radius: 40px; border: 1px solid var(--vp-c-border); background: var(--vp-c-bg); box-shadow: 0 24px 60px -24px rgba(0, 0, 0, 0.22), 0 0 0 8px var(--vp-c-bg-soft); }
.si-phone-bar { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 650; padding: 2px 8px 0; color: var(--vp-c-text-2); }
.si-notch { width: 78px; height: 22px; border-radius: 999px; background: var(--vp-c-text-1); }
.si-phone-date { font-size: 22px; font-weight: 800; margin: 18px 4px 12px !important; letter-spacing: -0.02em; }
.si-summary { padding: 16px; border-radius: 18px; background: var(--vp-c-text-1); color: var(--vp-c-bg); }
.si-summary strong { font-size: 26px; font-weight: 800; margin-right: 8px; letter-spacing: -0.02em; }
.si-summary span { font-size: 13px; opacity: 0.75; }
.si-progress { height: 6px; border-radius: 999px; background: rgba(127, 127, 127, 0.35); margin-top: 12px; overflow: hidden; }
.si-progress i { display: block; height: 100%; border-radius: inherit; background: var(--vp-c-bg); }
.si-doses { list-style: none; padding: 0; margin: 14px 0 0; display: grid; gap: 8px; }
.si-doses li { display: flex; align-items: center; gap: 10px; padding: 12px; border-radius: 14px; border: 1px solid var(--vp-c-divider); }
.si-doses li > div { display: flex; flex-direction: column; flex: 1; min-width: 0; }
.si-doses b { font-size: 14px; }
.si-doses small { font-size: 11.5px; color: var(--vp-c-text-3); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.si-doses li.done b { color: var(--vp-c-text-2); }
.si-check { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--vp-c-text-1); color: var(--vp-c-bg); font-size: 12px; font-weight: 800; }
.si-dot { flex: none; width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--vp-c-text-1); }
.si-doses li.now { border-color: var(--vp-c-text-1); box-shadow: inset 0 0 0 1px var(--vp-c-text-1); }
.si-doses button { flex: none; height: 30px; padding: 0 12px; border-radius: 10px; background: var(--vp-c-text-1); color: var(--vp-c-bg); font-size: 12px; font-weight: 700; cursor: default; }

/* 이야기 */
.si-story { text-align: center; padding: 96px 0; border-top: 1px solid var(--vp-c-divider); border-bottom: 1px solid var(--vp-c-divider); }
.si-stanzas { display: grid; gap: 30px; }
.si-stanzas p { display: flex; flex-direction: column; gap: 4px; font-size: clamp(17px, 2.2vw, 21px); line-height: 1.7; color: var(--vp-c-text-2); }
.si-story-end { margin-top: 48px !important; font-size: clamp(21px, 3vw, 28px); line-height: 1.55; font-weight: 750; letter-spacing: -0.02em; }

/* 만든 이유 */
.si-why { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; padding: 104px 0 40px; }
.si-why-text h2 { margin-bottom: 26px; }
.si-why-text p + p, .si-why-text h2 + p { margin-top: 12px !important; }
.si-why-text p:not(.si-kicker) { font-size: 16.5px; line-height: 1.8; color: var(--vp-c-text-2); }
.si-chat { display: flex; flex-direction: column; gap: 12px; padding: 28px; border-radius: 28px; background: var(--vp-c-bg-soft); }
.si-bubble { max-width: 78%; padding: 12px 16px; border-radius: 20px; font-size: 15.5px; line-height: 1.55; }
.si-bubble.me { align-self: flex-end; background: var(--vp-c-text-1); color: var(--vp-c-bg); border-bottom-right-radius: 6px; }
.si-bubble.other { align-self: flex-start; background: var(--vp-c-bg); color: var(--vp-c-text-1); border-bottom-left-radius: 6px; border: 1px solid var(--vp-c-divider); }

/* 대상 */
.si-block { padding: 104px 0 0; }
.si-audience { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-top: 40px; }
.si-card { display: flex; flex-direction: column; gap: 8px; padding: 24px 22px; border-radius: 20px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); }
.si-card strong { font-size: 16.5px; margin-top: 10px; line-height: 1.45; }
.si-card span { font-size: 14.5px; line-height: 1.65; color: var(--vp-c-text-2); }
.si-icon { width: 40px; height: 40px; padding: 8px; border-radius: 12px; background: var(--vp-c-bg-soft); fill: none; stroke: var(--vp-c-text-1); stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

/* 기능 */
.si-features { display: grid; gap: 20px; margin-top: 40px; }
.si-feature { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 40px; padding: 40px; border-radius: 28px; background: var(--vp-c-bg-soft); }
.si-num { font-family: var(--vp-font-family-mono); font-size: 13px; font-weight: 650; color: var(--vp-c-text-3); }
.si-feature h3 { font-size: clamp(21px, 2.6vw, 26px); line-height: 1.35; font-weight: 750; margin: 10px 0 12px; }
.si-feature p { font-size: 16px; line-height: 1.75; color: var(--vp-c-text-2); }
.si-visual { display: flex; flex-direction: column; align-items: center; gap: 10px; }

.si-toast { display: flex; align-items: center; gap: 12px; width: 100%; max-width: 340px; padding: 14px 16px; border-radius: 20px; background: var(--vp-c-bg); box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.18); }
.si-toast.faded { opacity: 0.5; transform: scale(0.96); }
.si-toast img { width: 36px; height: 36px; border-radius: 9px; }
.si-toast div { display: flex; flex-direction: column; }
.si-toast small { font-size: 11.5px; color: var(--vp-c-text-3); }
.si-toast b { font-size: 14.5px; }

.si-missed { width: 100%; max-width: 320px; padding: 20px; border-radius: 20px; background: var(--vp-c-bg); border: 1.5px solid var(--vp-c-text-1); display: flex; flex-direction: column; gap: 4px; }
.si-missed small { font-size: 12.5px; font-weight: 650; color: var(--vp-c-text-3); }
.si-missed b { font-size: 18px; }
.si-missed-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 14px; }
.si-missed-actions span { display: grid; place-items: center; height: 40px; border-radius: 12px; font-size: 13.5px; font-weight: 700; background: var(--vp-c-bg-soft); }
.si-missed-actions span.primary { background: var(--vp-c-text-1); color: var(--vp-c-bg); }

.si-sheet { width: 100%; max-width: 300px; display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px 22px 22px; border-radius: 26px; background: var(--vp-c-bg); box-shadow: 0 10px 30px -12px rgba(0, 0, 0, 0.18); text-align: center; }
.si-sheet-handle { width: 36px; height: 4px; border-radius: 999px; background: var(--vp-c-border); margin-bottom: 10px; }
.si-sheet-icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--vp-c-text-1); font-weight: 800; margin-bottom: 6px; }
.si-sheet b { font-size: 17px; }
.si-sheet small { font-size: 13px; color: var(--vp-c-text-3); }
.si-sheet-btn { display: grid; place-items: center; width: 100%; height: 42px; margin-top: 14px; border-radius: 12px; background: var(--vp-c-text-1); color: var(--vp-c-bg); font-size: 14px; font-weight: 700; }

.si-calendar { width: 100%; max-width: 300px; padding: 18px; border-radius: 20px; background: var(--vp-c-bg); }
.si-cal-head { display: flex; justify-content: space-between; margin-bottom: 12px; font-size: 15px; }
.si-cal-head span { color: var(--vp-c-text-3); letter-spacing: 6px; }
.si-cal-grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; }
.si-cal-grid .w { font-size: 11px; color: var(--vp-c-text-3); }
.si-cal-grid .d { position: relative; height: 30px; display: grid; place-items: center; font-size: 12px; font-weight: 600; border-radius: 9px; color: var(--vp-c-text-2); }
.si-cal-grid .s1::after, .si-cal-grid .s2::after { content: ''; position: absolute; bottom: 2px; width: 4px; height: 4px; border-radius: 50%; }
.si-cal-grid .s1::after { background: var(--vp-c-text-1); }
.si-cal-grid .s2::after { border: 1px solid var(--vp-c-text-1); width: 5px; height: 5px; box-sizing: border-box; }
.si-cal-grid .s3 { background: var(--vp-c-text-1); color: var(--vp-c-bg); }
.si-cal-legend { display: flex; gap: 14px; margin-top: 12px; font-size: 11.5px; color: var(--vp-c-text-3); }
.si-cal-legend i { display: inline-block; width: 6px; height: 6px; border-radius: 50%; margin-right: 6px; vertical-align: middle; }
.si-cal-legend i.s1 { background: var(--vp-c-text-1); }
.si-cal-legend i.s2 { border: 1px solid var(--vp-c-text-1); }

/* 마무리 */
.si-end { text-align: center; padding: 112px 0 0; }
.si-end p { margin-top: 14px !important; font-size: 17px; color: var(--vp-c-text-2); }
.si-end .si-caption { margin-top: 56px !important; font-size: 12.5px; color: var(--vp-c-text-3); }

/* 좁은 화면 */
@media (max-width: 860px) {
  .si-hero, .si-why, .si-feature { grid-template-columns: 1fr; }
  .si-hero { padding: 48px 0 72px; gap: 56px; text-align: left; }
  .si-audience { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .si-feature { padding: 28px 22px; gap: 28px; }
  .si-why { gap: 32px; }
}
@media (max-width: 520px) {
  .si-audience { grid-template-columns: 1fr; }
  .si-story { padding: 72px 0; }
  .si-block, .si-why { padding-top: 80px; }
}
</style>
