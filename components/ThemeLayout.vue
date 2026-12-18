<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import SiteHeader from './SiteHeader.vue'
import SiteFooter from './SiteFooter.vue'
import HomeSidebar from './HomeSidebar.vue'

const { page } = useData()

const relPath = computed(() => page.value.relativePath || '')
const isHome = computed(() => relPath.value === 'index.md')

interface TocItem {
  level: number
  title: string
  slug: string
}

const toc = computed<TocItem[]>(() => {
  const list: TocItem[] = []
  const walk = (headers: any[]) => {
    for (const h of headers || []) {
      if (h.level === 2 || h.level === 3) {
        list.push({ level: h.level, title: h.title, slug: h.slug })
      }
      if (h.children?.length) walk(h.children)
    }
  }
  walk(page.value.headers || [])
  return list
})
</script>

<template>
  <div class="fj-shell">
    <SiteHeader />

    <main class="fj-main">
      <div class="fj-page-outer" :class="{ 'is-home': isHome }">
        <div class="fj-wrap">
          <div class="fj-two-col">
            <div v-if="isHome" class="fj-home-main">
              <Content />
            </div>
            <article v-else class="fj-inner-main fj-prose">
              <Content />
            </article>

            <div class="fj-side-col">
              <div class="fj-sticky-rail">
                <HomeSidebar :toc="isHome ? [] : toc" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<style scoped>
.fj-page-outer {
  padding: 28px 0 56px;
  background: #ffffff;
}

.fj-two-col {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(280px, 3fr);
  gap: 24px;
  align-items: stretch;
}

.fj-home-main,
.fj-inner-main {
  min-width: 0;
}

.fj-side-col {
  min-width: 0;
  align-self: stretch;
}

.fj-sticky-rail {
  position: sticky;
  top: 76px;
  max-height: calc(100vh - 92px);
  overflow-y: auto;
  padding-right: 2px;
}

@media (max-width: 960px) {
  .fj-two-col {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .fj-sticky-rail {
    position: static;
    max-height: none;
    overflow-y: visible;
  }
}

@media (max-width: 640px) {
  .fj-page-outer {
    padding: 18px 0 36px;
  }
}
</style>
