import fs from 'node:fs'
import path from 'node:path'
import { domains } from './domains.mjs'

// 정책서의 `### ID 이름` 소제목에서 정책을 읽는다. `✅`는 하는 것, `❌`는 하지 않는 것이다
export function readPolicies(srcDir) {
  const policies = []
  for (const { prefix, doc } of domains) {
    const source = fs.readFileSync(path.join(srcDir, 'policy', `${doc}.md`), 'utf-8')
    for (const block of source.split(/^### /m).slice(1)) {
      const [heading, ...rest] = block.split('\n')
      const match = heading.match(new RegExp(`^(${prefix}-\\d+) (.+)$`))
      if (!match) continue
      const body = rest.join('\n').split(/^## /m)[0]
      const rules = [...body.matchAll(/^- (✅|❌) (.+)$/gm)].map(([, mark, text]) => ({ type: mark === '✅' ? 'do' : 'dont', text }))
      const deprecated = /^- 폐기/m.test(body)
      if (!rules.length && !deprecated) throw new Error(`${match[1]}에 ✅ 또는 ❌ 규칙이 없다`)
      const field = (label) => body.match(new RegExp(`^- \\*\\*${label}\\*\\*: (.+)$`, 'm'))?.[1]
      policies.push({
        id: match[1],
        name: match[2],
        rule: rules.map((r) => r.text).join(' '),
        rules,
        deprecated,
        basis: field('근거')?.match(/D-\d+/g) ?? [],
        doc: `policy/${doc}.md`,
        url: `/policy/${doc}#${match[1]}`,
      })
    }
  }
  return policies
}
