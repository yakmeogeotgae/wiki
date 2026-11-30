<script setup>
import { computed, ref, watch } from 'vue'
import { withBase } from 'vitepress'
import { data as policies } from '../../policy/policies.data.mjs'
import { domains } from '../domains.mjs'

const PAGE = 20
const query = ref('')
const tab = ref('overview') // overview | all | 접두어
const limit = ref(PAGE)

const groups = domains.map((d) => ({ ...d, items: policies.filter((p) => p.id.startsWith(d.prefix + '-')) }))
const listing = computed(() => !!query.value.trim() || tab.value !== 'overview')

const matched = computed(() => {
  const q = query.value.trim().toLowerCase()
  return policies.filter(
    (p) =>
      (['overview', 'all'].includes(tab.value) || p.id.startsWith(tab.value + '-')) &&
      (!q || `${p.id} ${p.name} ${p.rule}`.toLowerCase().includes(q)),
  )
})

const visible = computed(() => {
  const page = matched.value.slice(0, limit.value)
  return groups.map((g) => ({ ...g, rows: page.filter((p) => p.id.startsWith(g.prefix + '-')) })).filter((g) => g.rows.length)
})

watch([query, tab], () => (limit.value = PAGE))
</script>

<template>
  <div class="pb">
    <input v-model="query" class="pb-search" type="search" placeholder="번호, 이름, 내용으로 정책 찾기" aria-label="정책 찾기" />

    <div class="pb-tabs" role="group" aria-label="도메인">
      <button type="button" :aria-pressed="tab === 'overview'" @click="tab = 'overview'">도메인별</button>
      <button type="button" :aria-pressed="tab === 'all'" @click="tab = 'all'">전체 <small>{{ policies.length }}</small></button>
      <button v-for="g in groups" :key="g.prefix" type="button" :aria-pressed="tab === g.prefix" @click="tab = g.prefix">
        {{ g.name }} <small>{{ g.items.length }}</small>
      </button>
    </div>

    <div v-if="!listing" class="pb-domains">
      <a v-for="g in groups" :key="g.prefix" :href="withBase(`/policy/${g.doc}`)" class="pb-domain">
        <span class="pb-domain-top"><strong>{{ g.name }}</strong><code>{{ g.prefix }}</code></span>
        <span class="pb-domain-about">{{ g.about }}</span>
        <span class="pb-domain-count">정책 {{ g.items.length }}개 →</span>
      </a>
    </div>

    <template v-else>
      <p class="pb-count">{{ matched.length }}개</p>
      <section v-for="g in visible" :key="g.prefix" class="pb-group">
        <p class="pb-group-name">{{ g.name }}</p>
        <a v-for="p in g.rows" :key="p.id" :href="withBase(p.url)" class="pb-row">
          <span class="pid">{{ p.id }}</span>
          <span class="pb-name">{{ p.name }}</span>
          <span class="pb-rule">{{ p.rule }}</span>
        </a>
      </section>
      <p v-if="!matched.length" class="policy-empty">찾는 정책이 없어요.</p>
      <button v-if="matched.length > limit" type="button" class="pb-more" @click="limit += PAGE">
        더 보기 ({{ matched.length - limit }}개 남음)
      </button>
    </template>
  </div>
</template>
