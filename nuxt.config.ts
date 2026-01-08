export default defineNuxtConfig({
  compatibilityDate: '2025-04-03', // Updated to current date
  devtools: { enabled: process.env.NODE_ENV === 'development' }, 
  ssr: true,
  modules: [
    '@nuxt/content',
    '@nuxt/image',
    // '@nuxtjs/sitemap',
    '@nuxtjs/robots'
  ],
  nitro: {
    compressPublicAssets: true,       // 压缩静态资源开启 Nitro 压缩
    prerender: {
      // 关闭自动爬虫式 prerender（在某些项目中会在构建时触发 useNuxtApp 在不正确时机调用）
      // 如果需要静态化特定路由，可在此添加 routes 列表
  crawlLinks: false,
  routes: [],
  // 在构建期间如果 prerender 有错误，不中断构建（临时缓解）
  failOnError: false
    }
  },
    routeRules: {
    // SSG
    '/': { static: true },
    '/insights': { static: true },
    '/insights/**': { static: true },

    '/cases': { static: true },
    '/cases/**': { static: true },

    '/services': { static: true },
    '/services/**': { static: true },

    '/about': { static: true },
    '/contact': { static: true },
    '/sitemap.xml': { proxy: '/api/sitemap.xml' }, 
  },


  // sitemap: {
  //   hostname: 'https://www.example-logistics.com',
  //   siteUrl: process.env.SITE_URL || 'https://www.example-logistics.com',
  //   xsl: false,
  //    routes: async () => {
  //     const routes: string[] = ['/', '/services', '/cases', '/about', '/contact', '/tools']

  //     // 动态文章（内容在 @nuxt/content 下）
  //     const { $content } = await import('@nuxt/content')

  //     // 1️⃣ 客户案例
  //     const cases = await $content('cases').only(['slug']).fetch()
  //     cases.forEach(c => routes.push(`/cases/${c.slug}`))

  //     // 2️⃣ 服务页（来自 services.ts）
  //     const { services } = await import('./composables/services')
  //     services.forEach(s => routes.push(`/services/${s.slug}`))

  //     // 3️⃣ 资讯中心文章
  //     const categories = ['company', 'industry', 'knowledge']
  //     for (const c of categories) {
  //       // 分类首页
  //       routes.push(`/insights?category=${c}`)

  //       // 文章页
  //       const articles = await $content('insight').where({ _dir: c }).only(['slug']).fetch()
  //       articles.forEach(a => routes.push(`/insights/${a.slug}`))
  //     }

  //     return routes
  //   }
  // },

  robots: {
    production: true,
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin']
      }
    ],
    sitemap: `${'https://www.speedexp.top'}/sitemap.xml`
  },


  runtimeConfig: {
    public: {
      siteUrl: 'https://www.speedexp.top',
      companyName: '时必达',
      phone: '13553796071',
      email: 'yellowhao68@gmail.com',
      address: 'Shenzhen, China',
      wechat: '扫码添加企业微信',
      wechatQr: '/images/wx.webp'  
    }
  },
  css: ['@/assets/css/main.scss', 'katex/dist/katex.min.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      link: [{ rel: 'canonical', href:  'https://www.speedexp.top' }]
    }
  },
  image: {    
    format: ['webp', 'avif'],
    densities: [1, 2],
    quality: 65,
    dir: 'public',
    screens: {
      mobile: 375,
      tablet: 768,
      desktop: 1280
    }
  },
  content: {
    highlight: {
      theme: 'github-dark'
    },
    markdown: {
      remarkPlugins: ['remark-math'],
      rehypePlugins: ['rehype-katex']
    },
    cache: true,            //缓存解析后的 Markdown 内容
    experimental: {
      clientDB: true       // ⚡ 浏览器 IndexedDB 缓存 Markdown 数据
    }
  },
  components: true,
  
  // Optional: Add to fix SCSS deprecation
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern'
        }
      }
    }
  }
})