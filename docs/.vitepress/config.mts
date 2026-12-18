import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://tizispeed.blog'

function toCanonicalUrl(relativePath: string): string {
  if (relativePath === 'index.md') return `${SITE_URL}/`
  const clean = relativePath
    .replace(/(^|\/)index\.md$/, '$1')
    .replace(/\.md$/, '')
  return `${SITE_URL}/${clean}`
}

export default defineConfig({
  lang: 'zh-CN',
  title: '梯子极速',
  titleTemplate: ':title｜梯子极速',
  description: '梯子极速 (tizispeed.blog)：中文梯子推荐、2026-2027 梯子推荐榜、12 家机场品牌档案核验、IEPL/IPLC 线路科普与选购指南。',
  appearance: false,
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo/tizispeed-logo.svg' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: '梯子极速 RSS', href: '/rss.xml' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
    ['meta', { property: 'og:site_name', content: '梯子极速' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ],

  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    const canonical = toCanonicalUrl(pageData.relativePath)
    const title = pageData.title || '梯子极速'
    const desc = pageData.description || '中文梯子推荐、梯子推荐榜与网络速度科普平台。'

    heads.push(['link', { rel: 'canonical', href: canonical }])
    heads.push(['meta', { property: 'og:url', content: canonical }])
    heads.push(['meta', { property: 'og:title', content: title }])
    heads.push(['meta', { property: 'og:description', content: desc }])

    if (pageData.relativePath === 'index.md') {
      const orgAndSite = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: '梯子极速',
            url: SITE_URL,
            logo: `${SITE_URL}/logo/tizispeed-logo.svg`,
            slogan: '每一次连接，都值得更快。'
          },
          {
            '@type': 'WebSite',
            name: '梯子极速',
            url: SITE_URL,
            inLanguage: 'zh-CN',
            potentialAction: {
              '@type': 'SearchAction',
              target: `${SITE_URL}/search?q={search_term_string}`,
              'query-input': 'required name=search_term_string'
            }
          }
        ]
      }
      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify(orgAndSite)])
    } else {
      const segments = pageData.relativePath.replace(/\.md$/, '').split('/').filter(Boolean)
      const breadcrumbItems = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
      ]
      let acc = SITE_URL
      segments.forEach((seg, i) => {
        if (seg === 'index') return
        acc += `/${seg}`
        breadcrumbItems.push({
          '@type': 'ListItem',
          position: breadcrumbItems.length + 1,
          name: i === segments.length - 1 ? title : seg,
          item: acc
        })
      })

      const pageGraph: any[] = [
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems
        },
        {
          '@type': 'Article',
          headline: title,
          description: desc,
          mainEntityOfPage: canonical,
          inLanguage: 'zh-CN',
          datePublished: '2026-12-18',
          dateModified: '2026-12-18',
          author: {
            '@type': 'Organization',
            name: '梯子极速编辑部',
            url: SITE_URL
          },
          publisher: {
            '@type': 'Organization',
            name: '梯子极速',
            url: SITE_URL
          }
        }
      ]

      if (pageData.relativePath === 'ranking/index.md' || pageData.relativePath === 'brands/index.md') {
        const brandSlugs = [
          ['边缘节点', '/brands/edgenova'], ['极连云', '/brands/jilianyun'], ['光年梯', '/brands/guangnianti'],
          ['速界', '/brands/sujie'], ['快狸', '/brands/kuaili'], ['可信云', '/brands/kexinyun'],
          ['云界线', '/brands/yunjiexian'], ['大佬云', '/brands/dalaoyun'], ['环球梯', '/brands/huanqiuti'],
          ['闪电鼠', '/brands/shandianshu'], ['榴莲云', '/brands/liulianyun'], ['神行加速', '/brands/shenxing']
        ]
        pageGraph.push({
          '@type': 'ItemList',
          name: '梯子极速收录品牌列表（商业展示序位）',
          numberOfItems: 12,
          itemListElement: brandSlugs.map(([name, path], idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name,
            url: `${SITE_URL}${path}`
          }))
        })
      }

      if (pageData.relativePath.startsWith('clients/') && pageData.relativePath !== 'clients/index.md') {
        pageGraph.push({
          '@type': 'HowTo',
          name: title,
          description: desc,
          inLanguage: 'zh-CN',
          step: [
            { '@type': 'HowToStep', name: '获取官方正版客户端', text: '从开源项目或官方应用商店下载对应系统客户端。' },
            { '@type': 'HowToStep', name: '复制服务商订阅链接', text: '登录服务商面板获取适配该客户端的订阅地址。' },
            { '@type': 'HowToStep', name: '导入订阅并开启规则分流', text: '在客户端导入订阅后开启规则模式（Rule）验证连通性。' }
          ]
        })
      }

      if (pageData.relativePath === 'faq/index.md') {
        pageGraph.push({
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: '梯子推荐榜的 1 至 12 名是按测速排名的吗？',
              acceptedAnswer: { '@type': 'Answer', text: '不是。本站明确区分固定商业展示顺序与客观核验维度，严禁因推广链接虚构测速跑分。' }
            },
            {
              '@type': 'Question',
              name: '为什么首次购买建议先选月付？',
              acceptedAnswer: { '@type': 'Answer', text: '跨境连接体验受本地宽带运营商、所在城市和晚高峰负载影响较大，先月付实测一个周期再决定长期周期更稳妥。' }
            }
          ]
        })
      }

      heads.push(['script', { type: 'application/ld+json' }, JSON.stringify({ '@context': 'https://schema.org', '@graph': pageGraph })])
    }

    return heads
  },

  themeConfig: {
    logo: '/logo/tizispeed-logo.svg',
    siteTitle: false,

    nav: [
      { text: '首页', link: '/' },
      { text: '梯子推荐榜', link: '/ranking/' },
      {
        text: '年度专题',
        items: [
          { text: '2026 梯子推荐', link: '/2026/' },
          { text: '2027 梯子推荐', link: '/2027/' },
          { text: '稳定梯子选择', link: '/stable/' },
          { text: '价格与成本对比', link: '/price/' }
        ]
      },
      {
        text: '品牌档案',
        items: [
          { text: '01 边缘节点（主推）', link: '/brands/edgenova' },
          { text: '02 极连云', link: '/brands/jilianyun' },
          { text: '03 光年梯', link: '/brands/guangnianti' },
          { text: '04 速界', link: '/brands/sujie' },
          { text: '05 快狸', link: '/brands/kuaili' },
          { text: '06 可信云', link: '/brands/kexinyun' },
          { text: '全部 12 家品牌', link: '/brands/' }
        ]
      },
      { text: '品牌对比', link: '/compare/' },
      {
        text: '速度与教程',
        items: [
          { text: '速度实验室', link: '/speed/' },
          { text: '线路架构指南', link: '/knowledge/line-architecture-guide' },
          { text: '新手购买教程', link: '/beginner/' },
          { text: '客户端教程', link: '/clients/' },
          { text: '故障排查', link: '/troubleshooting/' }
        ]
      },
      { text: '站内搜索', link: '/search' }
    ],

    sidebar: {
      '/brands/': [
        {
          text: '12 家收录品牌档案',
          items: [
            { text: '品牌总览', link: '/brands/' },
            { text: '01 边缘节点（主推）', link: '/brands/edgenova' },
            { text: '02 极连云', link: '/brands/jilianyun' },
            { text: '03 光年梯', link: '/brands/guangnianti' },
            { text: '04 速界', link: '/brands/sujie' },
            { text: '05 快狸', link: '/brands/kuaili' },
            { text: '06 可信云', link: '/brands/kexinyun' },
            { text: '07 云界线', link: '/brands/yunjiexian' },
            { text: '08 大佬云', link: '/brands/dalaoyun' },
            { text: '09 环球梯', link: '/brands/huanqiuti' },
            { text: '10 闪电鼠', link: '/brands/shandianshu' },
            { text: '11 榴莲云', link: '/brands/liulianyun' },
            { text: '12 神行加速', link: '/brands/shenxing' }
          ]
        }
      ],
      '/compare/': [
        {
          text: '品牌横向对比专题',
          items: [
            { text: '对比中心与交互工具', link: '/compare/' },
            { text: '12 家品牌综合对比', link: '/compare/all-12-brands' },
            { text: '边缘节点 vs 极连云', link: '/compare/edgenova-vs-jilianyun' },
            { text: '边缘节点 vs 光年梯', link: '/compare/edgenova-vs-guangnianti' },
            { text: '边缘节点 vs 速界', link: '/compare/edgenova-vs-sujie' },
            { text: '边缘节点 vs 快狸', link: '/compare/edgenova-vs-kuaili' },
            { text: '极连云 vs 光年梯', link: '/compare/jilianyun-vs-guangnianti' },
            { text: '速界 vs 可信云', link: '/compare/sujie-vs-kexinyun' },
            { text: '快狸 vs 云界线', link: '/compare/kuaili-vs-yunjiexian' },
            { text: '大佬云 vs 环球梯', link: '/compare/dalaoyun-vs-huanqiuti' },
            { text: '闪电鼠 vs 榴莲云', link: '/compare/shandianshu-vs-liulianyun' }
          ]
        }
      ],
      '/knowledge/': [
        {
          text: '速度与线路知识',
          items: [
            { text: '知识库总览', link: '/knowledge/' },
            { text: '梯子线路架构完整指南', link: '/knowledge/line-architecture-guide' },
            { text: '延迟、丢包与抖动区别', link: '/knowledge/latency-jitter-packet-loss' },
            { text: 'IEPL 与 IPLC 专线区别', link: '/knowledge/iepl-vs-iplc' },
            { text: 'BGP 网络与中转原理', link: '/knowledge/bgp-and-transit' },
            { text: '为什么晚高峰网络变慢', link: '/knowledge/why-slower-at-night' },
            { text: '节点地区如何选择', link: '/knowledge/region-selection' },
            { text: '线路倍率 1x 是什么意思', link: '/knowledge/traffic-multiplier' }
          ]
        }
      ],
      '/clients/': [
        {
          text: '客户端与配置教程',
          items: [
            { text: '客户端选择总览', link: '/clients/' },
            { text: 'Windows 与 Clash Verge Rev', link: '/clients/windows-clash-verge-rev' },
            { text: 'macOS 客户端与代理设置', link: '/clients/macos-guide' },
            { text: 'iOS 与 Shadowrocket 教程', link: '/clients/ios-shadowrocket' },
            { text: 'Android 客户端与订阅导入', link: '/clients/android-guide' },
            { text: '规则模式、全局与 TUN 模式', link: '/tutorials/rules-global-tun' }
          ]
        }
      ],
      '/troubleshooting/': [
        {
          text: '故障排查手册',
          items: [
            { text: '排障总览与诊断树', link: '/troubleshooting/' },
            { text: '节点超时与连接不上', link: '/troubleshooting/node-timeout' },
            { text: '订阅更新失败处理', link: '/troubleshooting/subscription-failed' },
            { text: 'DNS 异常与部分网站打不开', link: '/troubleshooting/dns-and-split-issues' },
            { text: '手机能连但电脑不行', link: '/troubleshooting/mobile-ok-pc-fail' }
          ]
        }
      ]
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新'
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '专题目录',
    darkModeSwitchLabel: '主题'
  }
})
