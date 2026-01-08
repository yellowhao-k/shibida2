<script setup lang="ts">
import { computed } from 'vue'
import type { InsightDir } from '~/composables/useContentStore'

const route = useRoute()

let config: any = {}
let contentStore: any
try {
  config = useRuntimeConfig().public
  contentStore = useContentStore()
} catch (e) {
  config = { siteUrl: '' }
  contentStore = ({ fetchArticle: async () => null, fetchPrevNext: async () => ({ prev: null, next: null }), fetchRelated: async () => [] } as any)
}

// 分类映射
const categoryMap: Record<InsightDir, string> = {
  company: '公司动态',
  industry: '行业新闻',
  knowledge: '知识百科'
}

// 解析 route category
const categoryFromRoute = route.params.category as InsightDir
const subDir: InsightDir | undefined = ['company','industry','knowledge'].includes(categoryFromRoute)
  ? categoryFromRoute
  : undefined

// 使用 useAsyncData 获取文章（SSR-safe）
const { data: article } = useAsyncData(
  `insight-${route.params.slug}`,
  async () => {
    const a = await contentStore.fetchArticle('insights', route.params.slug as string, subDir)
    if (!a) throw createError({ statusCode: 404, statusMessage: '文章未找到' })
    return a
  }
)

// current category computed
const currentCategory = computed(() => (article.value?._dir as InsightDir) || 'knowledge')

// prev/next via useAsyncData depending on article
const { data: prevNext } = useAsyncData(
  `insight-prevnext-${route.params.slug}`,
  async () => {
    if (!article.value) return { prev: null, next: null }
    return contentStore.fetchPrevNext('insights', article.value._path!, article.value._dir)
  }
)
const prev = computed(() => prevNext.value?.prev)
const next = computed(() => prevNext.value?.next)

// related
const { data: related } = useAsyncData(
  `insight-related-${route.params.slug}`,
  async () => {
    if (!article.value) return []
    return contentStore.fetchRelated({ currentPath: article.value._path!, section: 'insights', subDir: article.value._dir, limit: 4 })
  }
)

// 面包屑
const breadcrumbs = computed(() => [
  { label: '首页', to: '/' },
  { label: '资讯中心', to: '/insights' },
  { label: categoryMap[currentCategory.value], to: `/insights/${currentCategory.value}` },
  { label: article.value?.title }
])

// json-ld
const jsonLd = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: article.value?.title,
  description: article.value?.description,
  image: article.value ? `${config.siteUrl}${article.value.image}` : undefined,
  datePublished: article.value?.date,
  author: { '@type': 'Organization', name: config.companyName },
  mainEntityOfPage: article.value ? `${config.siteUrl}/insights/${currentCategory.value}/${article.value.slug}` : undefined
}))
</script>

<template>
  <SeoHead
    :title="article.title + ' | 资讯中心'"
    :description="article.description"
    :url="config.siteUrl + article._path"
    :image="article.image"
    type="article"
    :json-ld="jsonLd"
  />

  <div class="container">
    <Breadcrumbs :items="breadcrumbs" />

    <article class="grid-article">
      <div>
        <p class="meta">{{ article._dir }} · {{ article.date }}</p>
        <h1>{{ article.title }}</h1>
        <p>{{ article.description }}</p>

        <ContentRenderer :value="article" :hydrate="false">
          <template #empty>
            <p>文章内容加载中...</p>
          </template>
        </ContentRenderer>

        <div class="prev-next" v-if="prev || next">
          <div v-if="prev">
            <span>上一篇</span>
            <NuxtLink :to="`/insights/${currentCategory.value}/${prev.slug}`">{{ prev.title }}</NuxtLink>
          </div>
          <div v-if="next">
            <span>下一篇</span>
            <NuxtLink :to="`/insights/${currentCategory.value}/${next.slug}`">{{ next.title }}</NuxtLink>
          </div>
        </div>
      </div>

      <div class="sidebar">
        <TableOfContents v-if="article.body?.toc?.links" :toc="article.body.toc.links" />
        <RelatedArticles v-if="related?.length" :articles="related" />
      </div>
    </article>
  </div>
</template>

<style scoped>
.grid-article {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 2rem;
  margin-top: 2rem;
  overflow-x: hidden;
}

.prev-next {
  display: flex;
  justify-content: space-between;
  margin: 2rem 0;
}

.prev-next div span {
  display: block;
  font-size: 0.85rem;
  color: #64748b;
}

.meta {
  color: #64748b;
  margin-bottom: 0.5rem;
}

.sidebar {
  position: relative;
}

@media (max-width: 1024px) {
  .grid-article {
    grid-template-columns: 1fr;
  }
}
</style>
