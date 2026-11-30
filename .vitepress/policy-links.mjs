// 본문의 정책 번호(DOSE-5)와 대조 번호(L-5)를 해당 줄로 가는 링크로 바꾼다.
// 번호가 정의된 표의 첫 칸에는 링크 대신 앵커를 붙인다. 마크다운 원본은 바꾸지 않는다.
const targets = {
  MEM: 'policy/member',
  FAM: 'policy/family',
  PET: 'policy/pet',
  RX: 'policy/prescription',
  DOSE: 'policy/dose',
  NOTI: 'policy/notification',
  L: 'decisions/legacy',
  D: 'decisions/log',
}
const pattern = /\b(MEM|FAM|PET|RX|DOSE|NOTI|L|D)-(\d+)\b/g

export function policyLinks(md) {
  // VitePress는 표를 `<table tabindex="0">`로 직접 그려 속성을 버린다. 속성을 살린다.
  md.renderer.rules.table_open = (tokens, idx, options, env, self) =>
    `<table tabindex="0"${self.renderAttrs(tokens[idx])}>\n`

  md.core.ruler.push('policy-links', (state) => {
    const page = (state.env.relativePath ?? '').replace(/\.md$/, '')
    const tokens = state.tokens
    let table = null

    tokens.forEach((token, i) => {
      if (token.type === 'table_open') table = token
      // 정책 표(번호, 정책, 내용)에만 클래스를 붙인다
      if (token.type === 'th_open' && table && tokens[i + 1]?.content === '정책' && tokens[i - 2]?.content === '번호') {
        table.attrJoin('class', 'policy-table')
      }
      if (token.type !== 'inline') return

      const isFirstCell = tokens[i - 1]?.type === 'td_open' && tokens[i - 2]?.type === 'tr_open'
      const own = isFirstCell && token.content.match(/^(MEM|FAM|PET|RX|DOSE|NOTI|L|D)-\d+$/)
      if (own && targets[own[1]] === page) {
        tokens[i - 1].attrSet('id', own[0])
        return
      }
      // 날짜만 있는 칸은 줄을 바꾸지 않는다
      if (tokens[i - 1]?.type === 'td_open' && /^\d{4}-\d{2}-\d{2}$/.test(token.content)) tokens[i - 1].attrJoin('class', 'nowrap')
      if (tokens[i - 1]?.type === 'heading_open') {
        // `### DOSE-5 놓침의 기준`의 앵커를 번호로 바꾼다. 다른 문서가 `#DOSE-5`로 가리킨다
        const id = token.content.match(/^(MEM|FAM|PET|RX|DOSE|NOTI)-\d+(?= )/)
        if (id && targets[id[1]] === page) {
          tokens[i - 1].attrSet('id', id[0])
          for (const child of token.children) {
            if (child.type === 'link_open' && child.attrGet('class') === 'header-anchor') child.attrSet('href', `#${id[0]}`)
          }
          const first = token.children[0]
          if (first?.type === 'text' && first.content.startsWith(id[0] + ' ')) {
            const tag = new state.Token('html_inline', '', 0)
            tag.content = `<span class="pid">${id[0]}</span>`
            first.content = first.content.slice(id[0].length) // 앞의 공백을 남겨 목차에서도 번호와 이름이 띄어 보이게 한다
            token.children.unshift(tag)
          }
        }
        return
      }

      let inLink = 0
      token.children = token.children.flatMap((child) => {
        if (child.type === 'link_open') inLink++
        if (child.type === 'link_close') inLink--
        if (child.type !== 'text' || inLink) return [child]

        const out = []
        let last = 0
        const text = (content) => {
          const t = new state.Token('text', '', 0)
          t.content = content
          return t
        }
        for (const match of child.content.matchAll(pattern)) {
          const open = new state.Token('link_open', 'a', 1)
          open.attrSet('href', `/${targets[match[1]]}#${match[0]}`)
          open.attrSet('class', 'policy-ref')
          out.push(text(child.content.slice(last, match.index)), open, text(match[0]), new state.Token('link_close', 'a', -1))
          last = match.index + match[0].length
        }
        if (!out.length) return [child]
        out.push(text(child.content.slice(last)))
        return out
      })
    })
  })
}
