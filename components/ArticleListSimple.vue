<script setup lang="ts">
interface Entry {
  code?: string
  tag: string
  title: string
  desc: string
  href: string
}

defineProps<{
  heading: string
  lead: string
  entries: Entry[]
}>()
</script>

<template>
  <div class="fj-dir">
    <h1>{{ heading }}</h1>
    <p class="fj-dir-lead">{{ lead }}</p>

    <ul class="fj-dir-list">
      <li v-for="item in entries" :key="item.href" class="fj-dir-item">
        <div class="fj-dir-top">
          <span class="fj-badge fj-badge--gray">{{ item.tag }}</span>
          <a :href="item.href" class="fj-dir-link">{{ item.title }}</a>
        </div>
        <p>{{ item.desc }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.fj-dir-lead {
  color: var(--fj-text-muted);
  margin-bottom: 20px !important;
}

.fj-dir-list {
  list-style: none;
  margin: 0 !important;
  padding: 0 !important;
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  background: #ffffff;
}

.fj-dir-item {
  padding: 16px 18px;
  border-bottom: 1px solid var(--fj-border);
  margin: 0 !important;
}

.fj-dir-item:last-child {
  border-bottom: none;
}

.fj-dir-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.fj-dir-link {
  font-size: 1.02rem;
  font-weight: 700;
  color: var(--fj-heading) !important;
  text-decoration: none !important;
}

.fj-dir-link:hover {
  color: var(--fj-blue) !important;
  text-decoration: underline !important;
}

.fj-dir-item p {
  margin: 0 !important;
  font-size: 13.5px;
  color: var(--fj-text-muted);
}
</style>
