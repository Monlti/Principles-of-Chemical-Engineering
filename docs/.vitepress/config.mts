import { defineConfig } from 'vitepress'
// https://vitepress.dev/reference/site-config
export default defineConfig({
  markdown: {
    math: {
      engine: 'mathjax',
      mathjax: {
        tex: {
          packages: ['base', 'ams']
        }
      }
    }
  },
  title: "Principles of Chemical Engineering",
  description: "Review Materials",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/' },
      { text: '流体流动', link: '/ch01/fluid-flow' },
      { text: '项目初衷', link: '/markdown-examples' }
    ],

    sidebar: [
      {
        text: '化工原理复习',
        items: [
          {
            text: '第一章 流体流动',
            items: [
              { text: '流体静力学', link: '/ch01/fluid-statics' },
              { text: '流体动力学', link: '/ch01/fluid-flow' }
            ]
          },
          {
            text: '第二章 流体输送机械',
            link: '/ch02/pumps'
          }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Monlti/Principles-of-Chemical-Engineering' }
    ],

    footer: {
      message: '化工原理复习资料 | 持续更新中',
      copyright: 'Copyright © 2026 化工原理复习项目'
    },

    editLink: {
      pattern: 'https://github.com/Monlti/Principles-of-Chemical-Engineering/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'short'
      }
    },

    search: {
      provider: 'local'
    }
  }
})
