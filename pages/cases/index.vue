<script setup lang="ts">
import { computed } from 'vue'
import { useContentStore } from '~/composables/useContentStore'

const route = useRoute()
const contentStore = useContentStore()
const pageSize = 4

// ===== 使用公共缓存获取客户案例列表 =====
const { data: cases, pending } = await useAsyncData('cases-list', async () => {
  const list = await contentStore.fetchList({
    section: 'cases',
    onlyFields: ['title', 'description', 'date', 'image', 'slug', 'category']
  })
  return list
})

// 当前页
const currentPage = computed(() => {
  const p = Number(route.query.page)
  return p > 0 ? p : 1
})

// 分页后的列表
const pagedCases = computed(() => {
  if (!cases.value) return []
  const start = (currentPage.value - 1) * pageSize
  return cases.value.slice(start, start + pageSize)
})

// 面包屑
const breadcrumbs = [
  { label: '首页', to: '/' },
  { label: '客户案例' }
]
</script>


<template>
  <SeoHead
    title="跨境物流客户案例 | 行业新闻与实操指南"
    description="聚焦跨境物流行业动态与真实客户成功案例。分享中国至美欧、东南亚的海运空运解决方案，涵盖亚马逊FBA头程优化、DDP清关实录及运费节省技巧。阅读实操指南，助您降低风险，高效出海。"
  />

  <div class="container">
    <Breadcrumbs :items="breadcrumbs" />

    <div class="grid grid-2">
      <ArticleCard
        v-for="item in pagedCases"
        :key="item._path"
        :title="item.title"
        :description="item.description"
        :to="`/cases/${item.slug}`"
        :date="item.date"
        :category="item.category"
        :image="item.image"
      />
    </div>

    <!-- 分页 -->
    <Pagination
      :total="cases?.length || 0"
      :page-size="pageSize"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  gap: 1.2rem;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
}
</style>


