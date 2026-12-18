<script setup lang="ts">
import { onMounted, ref } from 'vue'

interface SearchResultItem {
  url: string
  meta: { title?: string }
  excerpt: string
}

const query = ref('')
const results = ref<SearchResultItem[]>([])
const loading = ref(false)
const unavailable = ref(false)
let pagefindApi: any = null

onMounted(async () => {
  if (typeof window === 'undefined') return
  try {
    const pfUrl = '/pagefind/pagefind.js'
    pagefindApi = await import(/* @vite-ignore */ pfUrl)
    await pagefindApi.init()
  } catch {
    unavailable.value = true
  }
})

const runSearch = async () => {
  const q = query.value.trim()
  if (!q || !pagefindApi) {
    results.value = []
    return
  }
  loading.value = true
  try {
    const search = await pagefindApi.search(q)
    const slice = search.results.slice(0, 10)
    results.value = await Promise.all(slice.map((r: any) => r.data()))
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="fj-pf-box">
    <input
      v-model="query"
      type="search"
      placeholder="输入关键词检索全站（例如：边缘节点、IPLC、月付、Shadowrocket）..."
      aria-label="站内全文搜索"
      class="fj-pf-input"
      @input="runSearch"
    />
    <p v-if="unavailable" class="fj-pf-hint">
      提示：Pagefind 静态索引将在生产构建后生效，当前可使用顶部导航浏览各专题。
    </p>
    <p v-else-if="loading" class="fj-pf-hint">正在检索全站索引...</p>
    <div v-else-if="results.length > 0" class="fj-pf-results">
      <a v-for="item in results" :key="item.url" :href="item.url" class="fj-pf-item">
        <strong>{{ item.meta?.title || item.url }}</strong>
        <span class="fj-pf-excerpt" v-html="item.excerpt"></span>
      </a>
    </div>
    <p v-else-if="query.trim().length > 0" class="fj-pf-hint">未找到匹配结果，请尝试更换关键词。</p>
  </div>
</template>

<style scoped>
.fj-pf-box {
  background: var(--fj-bg-alt);
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 18px;
  margin: 16px 0;
}

.fj-pf-input {
  width: 100%;
  padding: 10px 14px;
  border-radius: var(--fj-radius-sm);
  border: 1px solid var(--fj-border-strong);
  background: #ffffff;
  color: var(--fj-heading);
  font-size: 15px;
}

.fj-pf-hint {
  margin: 10px 0 0;
  font-size: 13.5px;
  color: var(--fj-text-muted);
}

.fj-pf-results {
  margin-top: 14px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fj-pf-item {
  padding: 12px 14px;
  border-radius: var(--fj-radius-sm);
  background: #ffffff;
  border: 1px solid var(--fj-border);
  text-decoration: none !important;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.fj-pf-item:hover {
  border-color: var(--fj-blue);
}

.fj-pf-item strong {
  color: var(--fj-heading);
  font-size: 15px;
}

.fj-pf-excerpt {
  color: var(--fj-text-muted);
  font-size: 13px;
  line-height: 1.5;
}
</style>
