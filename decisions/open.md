<script setup>
import { withBase } from 'vitepress'
import { data } from './open.data.mjs'
</script>

# 미정 목록

아직 정하지 않은 것을 한곳에 모아 보여 준다. 각 문서의 `정하지 않은 것`에서 자동으로 모으므로 **고칠 때는 원본 문서를 고친다.**

<p>전체 <strong>{{ data.reduce((sum, page) => sum + page.items.length, 0) }}</strong>건</p>

<div v-for="page in data" :key="page.url">
  <h3><a :href="withBase(page.url)">{{ page.title }}</a> ({{ page.items.length }})</h3>
  <p v-if="page.blocking" class="note">{{ page.blocking }}</p>
  <ul><li v-for="item in page.items" :key="item">{{ item }}</li></ul>
</div>
