import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'Web3 开发学习',
  description: '从零到一的 Web3 开发完整学习路径',

  // GitHub Pages 部署配置
  // 如果仓库名是 web3-learning，base 设为 '/web3-learning/'
  // 如果是 user.github.io 仓库，base 设为 '/'
  base: '/web3-learning/',

  head: [
    ['link', { rel: 'icon', href: '/web3-learning/favicon.svg' }],
  ],

  themeConfig: {
    logo: '/logo.svg',

    nav: [
      { text: '首页', link: '/' },
      { text: '学习路线', link: '/07' },
      {
        text: '章节',
        items: [
          { text: '⛓ 基础概念', link: '/01' },
          { text: '🧱 技术栈', link: '/02' },
          { text: '📝 Solidity', link: '/03' },
          { text: '🌐 生态全景', link: '/04' },
          { text: '🛠 实战项目', link: '/05' },
          { text: '📚 资源汇总', link: '/06' },
        ]
      },
    ],

    sidebar: [
      {
        text: 'Web3 开发学习',
        items: [
          { text: '⛓ Web3 基础概念', link: '/01' },
          { text: '🧱 技术栈全景', link: '/02' },
          { text: '📝 Solidity 编程指南', link: '/03' },
          { text: '🌐 生态全景', link: '/04' },
          { text: '🛠 实战项目指南', link: '/05' },
          { text: '📚 学习资源汇总', link: '/06' },
          { text: '🗺 学习路线图', link: '/07' },
        ]
      }
    ],

    // 社交链接
    socialLinks: [
      { icon: 'github', link: 'https://github.com/' },
    ],

    // 搜索
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索' },
          modal: {
            displayDetails: '显示详情',
            resetButtonTitle: '清除查询',
            backButtonTitle: '返回',
            noResultsText: '没有找到相关结果',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    // 编辑链接
    editLink: {
      pattern: 'https://github.com/YOUR_USERNAME/web3-learning/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },

    // 页脚
    footer: {
      message: '基于公开资料整理的学习资料',
      copyright: 'Web3 Learning'
    },

    // 大纲（目录）
    outline: {
      label: '页面导航',
      level: [2, 3],
    },

    // 上/下页导航
    docFooter: {
      prev: '上一篇',
      next: '下一篇',
    },

    // 最后更新时间
    lastUpdated: {
      text: '最后更新于',
    },

    // 返回顶部
    returnToTopLabel: '返回顶部',

    // 暗色模式
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
  },

  // Markdown 配置
  markdown: {
    lineNumbers: true,
  },

  // 最后更新时间
  lastUpdated: true,
})
