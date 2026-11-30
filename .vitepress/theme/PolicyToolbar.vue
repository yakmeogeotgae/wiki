<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const query = ref('')
const compact = ref(false)
const total = ref(0)
const shown = ref(0)

const cards = () => [...document.querySelectorAll('.vp-doc section.policy')]

function filter() {
  const q = query.value.trim().toLowerCase()
  let n = 0
  for (const card of cards()) {
    card.hidden = !!q && !card.textContent.toLowerCase().includes(q)
    if (!card.hidden) n++
  }
  shown.value = n
  // 남은 정책이 없는 묶음 제목은 숨긴다
  for (const h2 of document.querySelectorAll('.vp-doc h2')) {
    let el = h2.nextElementSibling
    const inGroup = []
    while (el && el.tagName !== 'H2') {
      if (el.matches('section.policy')) inGroup.push(el)
      el = el.nextElementSibling
    }
    if (inGroup.length) h2.hidden = inGroup.every((c) => c.hidden)
  }
}

// 번호 링크로 이동할 때는 검색을 풀어 대상이 보이게 한다
async function onHash() {
  if (!query.value) return
  query.value = ''
  await nextTick()
  document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
}

function applyCompact() {
  document.documentElement.classList.toggle('policy-compact', compact.value)
}

onMounted(() => {
  try { compact.value = localStorage.getItem('wiki-policy-compact') === '1' } catch {}
  applyCompact()
  total.value = shown.value = cards().length
  window.addEventListener('hashchange', onHash)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', onHash)
  document.documentElement.classList.remove('policy-compact')
})
watch(query, filter)
watch(compact, (v) => {
  applyCompact()
  try { localStorage.setItem('wiki-policy-compact', v ? '1' : '0') } catch {}
})
</script>

<template>
  <div class="policy-toolbar">
    <div class="policy-toolbar-row">
      <input v-model="query" type="search" placeholder="이 문서에서 번호, 이름, 내용으로 찾기" aria-label="정책 찾기" />
      <div class="segmented" role="group" aria-label="보기 방식">
        <button type="button" :aria-pressed="!compact" @click="compact = false">자세히</button>
        <button type="button" :aria-pressed="compact" @click="compact = true">규칙만</button>
      </div>
    </div>
    <div class="policy-toolbar-info">
      <span>{{ query ? `${shown} / ${total}개` : `${total}개` }}</span>
      <span class="legend"><i class="rule-icon do">✓</i>한다<i class="rule-icon dont">✕</i>하지 않는다</span>
    </div>
    <p v-if="query && !shown" class="policy-empty">찾는 정책이 없어요.</p>
  </div>
</template>
