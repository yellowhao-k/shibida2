<script setup lang="ts">
const props = defineProps<{
  title: string
  description: string
  url?: string
  image?: string
  type?: string
  jsonLd?: Record<string, any> | Record<string, any>[]
}>()

let config: any = {}
try {
  config = useRuntimeConfig().public
} catch (e) {
  config = { siteUrl: '' }
}

// Guard useRoute/useNuxtApp calls during prerender: if the Nuxt app
// isn't available the composable will throw — catch and provide
// a safe fallback so prerender doesn't crash the whole build.
const canonical = computed(() => {
  try {
    return props.url || `${config.siteUrl}${useRoute().fullPath}`
  } catch (e) {
    // fallback to site root when route/app is unavailable
    return props.url || config.siteUrl
  }
})

useHead({
  title: props.title,
  link: [{ rel: 'canonical', href: canonical.value }]
})

try {
  useSeoMeta({
    title: props.title,
    ogTitle: props.title,
    description: props.description,
    ogDescription: props.description,
    ogType: props.type || 'website',
    ogUrl: canonical.value,
    ogImage: props.image || `${config.siteUrl}/social-share.jpg`,
    twitterCard: 'summary_large_image'
  })
} catch (e) {
  // If useSeoMeta/useHead cannot run (rare), silently degrade.
}

if (props.jsonLd) {
  try {
    useHead({
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(props.jsonLd)
        }
      ]
    })
  } catch (e) {
    // noop
  }
}
</script>

<template>
  <slot />
</template>

