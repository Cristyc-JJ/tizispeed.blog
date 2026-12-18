<script setup lang="ts">
interface RelatedLink {
  title: string
  href: string
  category?: string
}

defineProps<{
  items: RelatedLink[]
}>()
</script>

<template>
  <aside class="fj-related" aria-label="相关文章推荐">
    <h3>延伸阅读</h3>
    <ul>
      <li v-for="item in items" :key="item.href">
        <span v-if="item.category" class="fj-badge fj-badge--gray">{{ item.category }}</span>
        <a :href="item.href">{{ item.title }}</a>
      </li>
    </ul>
  </aside>
</template>

<style scoped>
.fj-related {
  margin-top: 32px;
  padding: 18px 20px;
  background: var(--fj-bg-alt);
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
}

.fj-related h3 {
  margin: 0 0 12px !important;
  font-size: 1rem !important;
  color: var(--fj-heading);
}

.fj-related ul {
  list-style: none;
  margin: 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.fj-related li {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0 !important;
}

.fj-related a {
  font-weight: 600;
  font-size: 14px;
}
</style>
