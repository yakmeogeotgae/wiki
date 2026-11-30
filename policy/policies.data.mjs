import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { readPolicies } from '../.vitepress/policies.mjs'

const srcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

export default {
  watch: ['./*.md'],
  load: () => readPolicies(srcDir),
}
