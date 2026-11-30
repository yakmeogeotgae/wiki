// 각 문서의 "정하지 않은 것"을 모은다. 목록의 원본은 각 문서다.
import fs from 'node:fs'
import path from 'node:path'

export default {
  watch: ['../company/*.md', '../features/*.md', '../policy/*.md'],
  load(files) {
    return files
      .filter((file) => !file.endsWith('/index.md'))
      .sort()
      .map((file) => {
        const source = fs.readFileSync(file, 'utf-8')
        const section = source.split(/^## 정하지 않은 것$/m)[1]?.split(/^## /m)[0] ?? ''
        const items = section.split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2).replaceAll('`', ''))
        const title = source.match(/^# (.+)$/m)?.[1] ?? path.basename(file, '.md')
        const blocking = section.split('\n').find((l) => l.trim() && !l.startsWith('- '))?.trim()
        const url = '/' + path.basename(path.dirname(file)) + '/' + path.basename(file, '.md') + '#정하지-않은-것'
        return { title, url, items, blocking }
      })
      .filter((page) => page.items.length)
  },
}
