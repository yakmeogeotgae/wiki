<script setup>
import { onMounted, ref } from 'vue'

const closed = ref(false)

function apply() {
  document.documentElement.classList.toggle('sidebar-closed', closed.value)
}
function toggle() {
  closed.value = !closed.value
  apply()
  try { localStorage.setItem('wiki-sidebar-closed', closed.value ? '1' : '0') } catch {}
}
onMounted(() => {
  try { closed.value = localStorage.getItem('wiki-sidebar-closed') === '1' } catch {}
  apply()
})
</script>

<template>
  <button
    type="button"
    class="sidebar-toggle"
    :aria-expanded="!closed"
    :aria-label="closed ? '사이드바 열기' : '사이드바 닫기'"
    :title="closed ? '사이드바 열기' : '사이드바 닫기'"
    @click="toggle"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="M9.5 4.5v15" />
      <path :d="closed ? 'M13.5 9.5l3 2.5-3 2.5' : 'M16.5 9.5l-3 2.5 3 2.5'" />
    </svg>
  </button>
</template>
