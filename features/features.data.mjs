import { createContentLoader } from 'vitepress'

export default createContentLoader('features/*.md', {
  transform: (pages) =>
    pages
      .filter((page) => !page.url.endsWith('/features/'))
      .map((page) => ({ url: page.url, ...page.frontmatter }))
      .sort((a, b) => (a.epic ?? 99) - (b.epic ?? 99)),
})
