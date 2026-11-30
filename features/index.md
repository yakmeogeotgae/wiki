---
status: 확정
---
<script setup>
import { withBase } from 'vitepress'
import { data as features } from './features.data.mjs'
</script>

# 기능 명세

에픽 하나에 기능 명세 하나를 둔다. **이번에 무엇을 만드는지**를 정하고, 규칙은 정책서의 번호로 가리킨다.

## 시작 조건

- 기능 명세의 상태가 `확정`이어야 그 에픽의 티켓을 만든다.
- 그 에픽을 막는 `정하지 않은 것`이 없어야 한다.
- 그 에픽이 쓰는 [기존 기획 대조](../decisions/legacy.md) 항목을 먼저 정한다.

## 목록

아직 쓰지 않은 에픽은 목록에 없다.

<table>
  <thead><tr><th>에픽</th><th>기능</th><th>상태</th></tr></thead>
  <tbody>
    <tr v-for="f in features" :key="f.url">
      <td>{{ f.epic }}</td>
      <td><a :href="withBase(f.url)">{{ f.title }}</a></td>
      <td><span class="status-badge" :data-status="f.status">{{ f.status }}</span></td>
    </tr>
  </tbody>
</table>

양식은 [적는 법](../guide.md#기능-명세-양식)에 있다.
