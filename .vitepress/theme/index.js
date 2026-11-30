import { h } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import StatusBadge from './StatusBadge.vue'
import ServiceIntro from './ServiceIntro.vue'
import PolicyBrowser from './PolicyBrowser.vue'
import PolicyToolbar from './PolicyToolbar.vue'
import SidebarToggle from './SidebarToggle.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ServiceIntro', ServiceIntro)
    app.component('PolicyBrowser', PolicyBrowser)
    app.component('PolicyToolbar', PolicyToolbar)
  },
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'doc-before': () => h(StatusBadge),
      'nav-bar-content-before': () => h(SidebarToggle),
    }),
}
