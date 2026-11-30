<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'

const { frontmatter } = useData()
const status = computed(() => frontmatter.value.status)
const help = {
  초안: '아직 확정이 아니다. 개발의 근거로 쓰지 않는다',
  검토: '결정을 기다린다',
  확정: '개발의 근거로 쓴다',
  폐기: '더 쓰지 않는다',
}
</script>

<template>
  <div v-if="status" class="status-line">
    <span class="status-badge" :data-status="status">{{ status }}</span>
    <span class="status-help">{{ help[status] }}</span>
  </div>
</template>
