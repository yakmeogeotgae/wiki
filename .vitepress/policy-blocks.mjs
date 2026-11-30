// 정책 문서의 화면 구성. 마크다운 원본은 평범한 소제목과 목록이다.
// - 정책 한 건(`### ID 이름`부터 다음 소제목 전까지)을 카드로 감싼다
// - `✅`, `❌`로 시작하는 줄은 긍정·부정 규칙, `**예시**`처럼 시작하는 줄은 보조 설명으로 표시한다
// - 첫 묶음 앞에 검색 도구 막대를 넣는다
const isPolicyHeading = (tokens, i) => tokens[i].type === 'heading_open' && tokens[i].tag === 'h3' && /^(MEM|FAM|PET|RX|DOSE|NOTI)-\d+$/.test(tokens[i].attrGet('id') ?? '')

const marks = {
  '✅': { cls: 'rule rule-do', label: '한다', icon: '✓' },
  '❌': { cls: 'rule rule-dont', label: '하지 않는다', icon: '✕' },
}

export function policyBlocks(md) {
  md.core.ruler.push('policy-blocks', (state) => {
    const page = state.env.relativePath ?? ''
    if (!/^policy\/(?!index)[^/]+\.md$/.test(page)) return

    const html = (content) => {
      const t = new state.Token('html_block', '', 0)
      t.content = content
      return t
    }

    const out = []
    let open = false
    let toolbar = false
    let firstMeta = true
    state.tokens.forEach((token, i) => {
      const isHeading = token.type === 'heading_open' && ['h1', 'h2', 'h3'].includes(token.tag)
      if (isHeading && open) {
        out.push(html('</section>\n'))
        open = false
      }
      if (!toolbar && token.type === 'heading_open' && token.tag === 'h2') {
        out.push(html('<PolicyToolbar />\n'))
        toolbar = true
      }
      if (isPolicyHeading(state.tokens, i)) {
        out.push(html(`<section class="policy" data-policy="${token.attrGet('id')}">\n`))
        open = true
        firstMeta = true
      }
      if (open && token.type === 'inline' && state.tokens[i - 2]?.type === 'list_item_open') {
        const li = state.tokens[i - 2]
        const first = token.children.find((c) => c.type !== 'text' || c.content)
        const mark = first?.type === 'text' ? marks[first.content.slice(0, 1)] : null
        if (mark) {
          li.attrJoin('class', mark.cls)
          first.content = first.content.slice(1).trimStart()
          const icon = new state.Token('html_inline', '', 0)
          icon.content = `<span class="rule-icon" role="img" aria-label="${mark.label}">${mark.icon}</span>`
          const start = new state.Token('html_inline', '', 0)
          start.content = '<span class="rule-text">'
          const end = new state.Token('html_inline', '', 0)
          end.content = '</span>'
          token.children = [icon, start, ...token.children, end]
        } else if (first?.type === 'strong_open') {
          li.attrJoin('class', firstMeta ? 'meta meta-first' : 'meta')
          firstMeta = false
        }
      }
      out.push(token)
    })
    if (open) out.push(html('</section>\n'))
    state.tokens = out
  })
}
