import { h } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
// @ts-ignore
import ReciteCard from './components/ReciteCard.vue'
// @ts-ignore
import ReciteSwitcher from './components/ReciteSwitcher.vue'

export default {
  extends: DefaultTheme,
  Layout: () => {
    return h(DefaultTheme.Layout, null, {
      // 在导航栏右侧添加开关
      'nav-bar-content-after': () => h(ReciteSwitcher)
    })
  },
  enhanceApp({ app }) {
    // 注册为全局组件
    app.component('ReciteCard', ReciteCard)
  }
} satisfies Theme
