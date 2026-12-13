---
status: 확정
---
# 조직

## 조직도

::: info `(claude)`는 가상 인물이에요
`(claude)`가 붙은 담당은 실제 사람이 아니라 **Claude가 맡는 가상 인물**이다. 가상 인물은 초안과 의견을 내고, 확정은 곽태풍이 한다.
:::

<div class="org">

- **CEO** 곽태풍
  - **CTO** 곽태풍
    - **서버 개발** 곽태풍
    - **앱 개발** 박사원 (claude)
    - **QA** 최대리 (claude)
  - **기획 (PM)** 김과장 (claude)
  - **디자인** 이주임 (claude)
  - **마케팅** 정주임 (claude)

</div>

## 책임과 담당 문서

| 역할 | 담당 | 책임 | 담당 문서 |
|---|---|---|---|
| CEO | 곽태풍 | 서비스 방향과 최종 결정 | [팀 소개](about.md), 조직, [결정 기록](../decisions/log.md) |
| CTO | 곽태풍 | 기술 방향과 기술 결정 | 코드 저장소의 기술 문서 |
| 서버 개발 | 곽태풍 | 서버 구현과 운영 | `backend` 저장소의 문서 |
| 앱 개발 | 박사원 (claude) | 앱 구현 | `app` 저장소의 문서 |
| QA | 최대리 (claude) | 수용 기준에 맞는지 확인 | 따로 없음 |
| 기획 (PM) | 김과장 (claude) | 기능의 범위와 규칙 정리 | [정책서](../policy/index.md), [기능 명세](../features/index.md), [용어집](../glossary.md), [기존 기획 대조](../decisions/legacy.md), [사용 시나리오](../service/scenarios.md), [적는 법](../guide.md), [갱신 기록](../changelog.md) |
| 디자인 | 이주임 (claude) | 화면과 문구 설계 | [앱 저장소의 design/](https://github.com/yakmeogeotgae/app/tree/main/design) |
| 마케팅 | 정주임 (claude) | 서비스를 알리는 일 | [서비스 소개](../service/intro.md) |

## 저장소
GitHub 조직 [yakmeogeotgae](https://github.com/yakmeogeotgae)에서 관리한다.

| 저장소 | 공개 | 담는 것 |
|---|---|---|
| `wiki` | 공개 | 이 위키 |
| `.github` | 공개 | 조직 소개 |
| `backend` | 공개 | 서버 코드와 기술 문서 |
| `app` | 공개 | iOS·Android 앱 코드와 기술 문서, 화면과 문구 설계 |

## 내용을 두는 곳

| 내용 | 두는 곳 |
|---|---|
| 서비스가 무엇을 하는지 | 이 위키 |
| 어떻게 만드는지 (구조, API, 데이터, 기술 결정) | 각 코드 저장소 |
