<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const mobileOpen = ref(false)

watch(() => route.path, () => {
  mobileOpen.value = false
})

const navItems = [
  { label: '梯子推荐', href: '/2026/' },
  { label: '梯子排行榜', href: '/ranking/' },
  { label: '便宜梯子', href: '/price/' },
  { label: '性价比梯子', href: '/stable/' },
  { label: '品牌测评', href: '/brands/' },
  { label: '使用教程', href: '/clients/' },
  { label: '梯子知识', href: '/knowledge/' }
]
</script>

<template>
  <header class="fj-header">
    <div class="fj-wrap fj-header-inner">
      <a href="/" class="fj-logo-link">
        <img src="/logo/tizispeed-logo.svg" alt="梯子极速" height="32" class="fj-logo-img" />
      </a>

      <nav class="fj-nav" aria-label="主导航">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="fj-nav-item"
          :class="{ 'is-active': route.path.startsWith(item.href) }"
        >
          {{ item.label }}
        </a>
        <a href="/search" class="fj-nav-item fj-nav-search">搜索</a>
      </nav>

      <button
        type="button"
        class="fj-mobile-btn"
        :aria-expanded="mobileOpen"
        aria-label="切换导航菜单"
        @click="mobileOpen = !mobileOpen"
      >
        {{ mobileOpen ? '关闭' : '菜单' }}
      </button>
    </div>

    <div v-show="mobileOpen" class="fj-mobile-menu">
      <div class="fj-wrap fj-mobile-links">
        <a
          v-for="item in navItems"
          :key="`m-${item.href}`"
          :href="item.href"
          class="fj-mobile-link"
          @click="mobileOpen = false"
        >
          {{ item.label }}
        </a>
        <a href="/search" class="fj-mobile-link" @click="mobileOpen = false">站内搜索</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.fj-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: #ffffff;
  border-bottom: 1px solid var(--fj-border);
}

.fj-header-inner {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.fj-logo-link {
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  flex-shrink: 0;
}

.fj-logo-img {
  height: 32px;
  width: auto;
}

.fj-nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.fj-nav-item {
  padding: 6px 11px;
  font-size: 14px;
  font-weight: 500;
  color: var(--fj-text);
  text-decoration: none;
  border-radius: var(--fj-radius-sm);
  white-space: nowrap;
}

.fj-nav-item:hover,
.fj-nav-item.is-active {
  color: var(--fj-blue);
  background: var(--fj-blue-soft);
}

.fj-nav-search {
  border: 1px solid var(--fj-border);
  margin-left: 4px;
}

.fj-mobile-btn {
  display: none;
  padding: 6px 14px;
  background: #ffffff;
  border: 1px solid var(--fj-border-strong);
  border-radius: var(--fj-radius-sm);
  color: var(--fj-heading);
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
}

.fj-mobile-menu {
  background: #ffffff;
  border-top: 1px solid var(--fj-border);
  border-bottom: 1px solid var(--fj-border);
  padding: 12px 0;
}

.fj-mobile-links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.fj-mobile-link {
  padding: 10px 12px;
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius-sm);
  color: var(--fj-heading);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 920px) {
  .fj-nav {
    display: none;
  }
  .fj-mobile-btn {
    display: inline-flex;
  }
}
</style>
