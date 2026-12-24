<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../data/brands.json'
import { setRandomAffiliateHref } from '../utils/affiliate'

interface TocItem {
  level: number
  title: string
  slug: string
}

withDefaults(defineProps<{
  toc?: TocItem[]
}>(), {
  toc: () => []
})

const pole = computed(() => brandsData.brands.find((b) => b.isFeatured) || brandsData.brands[0])
const top3 = computed(() => brandsData.brands.slice(0, 3))

const quickNav = [
  { label: '梯子推荐榜', href: '/ranking/' },
  { label: '2026 梯子推荐', href: '/2026/' },
  { label: '2027 梯子推荐', href: '/2027/' },
  { label: '品牌深度评测', href: '/brands/' },
  { label: '套餐价格对比', href: '/price/' },
  { label: '稳定性指南', href: '/stable/' },
  { label: '客户端教程', href: '/clients/' },
  { label: '常见问题', href: '/faq/' }
]

const latestArticles = [
  { title: '2026-2027 梯子推荐：年度选购专题', href: '/2026/', date: '2026-12-18' },
  { title: '边缘节点深度评测与套餐核验', href: '/brands/edgenova', date: '2026-12-18' },
  { title: '梯子线路架构完整指南', href: '/knowledge/line-architecture-guide', date: '2026-12-18' },
  { title: 'Windows Clash Verge Rev 教程', href: '/clients/windows-clash-verge-rev', date: '2026-12-18' }
]
</script>

<template>
  <aside class="fj-sidebar" aria-label="全站侧边栏">
    <!-- 0. 本页目录（内页有标题时显示） -->
    <div v-if="toc && toc.length" class="fj-sb-box">
      <h3 class="fj-sb-title">本页目录</h3>
      <ul class="fj-sb-toc">
        <li v-for="h in toc" :key="h.slug" :class="{ 'is-sub': h.level === 3 }">
          <a :href="`#${h.slug}`">{{ h.title }}</a>
        </li>
      </ul>
    </div>

    <!-- A. 快速导航 (桌面常驻，手机端可折叠) -->
    <div class="fj-sb-box">
      <details open class="fj-sb-details">
        <summary class="fj-sb-title">快速导航</summary>
        <ul class="fj-sb-nav">
          <li v-for="item in quickNav" :key="item.href">
            <a :href="item.href">{{ item.label }}</a>
          </li>
        </ul>
      </details>
    </div>

    <!-- B. 主推品牌：边缘节点（唯一主推） -->
    <div class="fj-sb-box fj-sb-box--pole">
      <div class="fj-sb-head-row">
        <span class="fj-sb-title" style="margin: 0;">主推品牌</span>
        <span class="fj-badge fj-badge--featured">唯一主推</span>
      </div>
      <div class="fj-sb-pole-id">
        <img :src="pole.logo" :alt="`${pole.name} Logo`" width="42" height="42" class="fj-sb-logo" />
        <div>
          <strong class="fj-sb-pole-name">{{ pole.name }}</strong>
          <span class="fj-sb-pole-en">{{ pole.enName }}</span>
        </div>
      </div>
      <p class="fj-sb-desc">{{ pole.tagline }}</p>
      <ul class="fj-sb-specs">
        <li><span>已核实套餐：</span>月付 ¥22 起（码 <code>xk808</code> 8折）</li>
        <li><span>已核实线路：</span>{{ pole.fields.lineArchitecture.shortLabel }}</li>
      </ul>
      <div class="fj-sb-actions">
        <a :href="pole.detailPath" class="fj-btn fj-btn--outline fj-btn--sm">品牌详情</a>
        <a
          :href="pole.affiliateUrl"
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          class="fj-btn fj-btn--primary fj-btn--sm"
          @pointerdown="setRandomAffiliateHref($event, pole)"
          @click="setRandomAffiliateHref($event, pole)"
        >
          官方注册
        </a>
      </div>
    </div>

    <!-- C. 品牌排行榜快捷入口 -->
    <div class="fj-sb-box">
      <h3 class="fj-sb-title">品牌排行榜快捷入口</h3>
      <ol class="fj-sb-rank">
        <li v-for="b in top3" :key="b.id">
          <a :href="b.detailPath" class="fj-sb-rank-link">
            <span class="fj-sb-rnum">{{ String(b.rank).padStart(2, '0') }}</span>
            <span class="fj-sb-rname">{{ b.name }}</span>
            <span class="fj-sb-rprice">¥{{ b.fields.startingPrice.value }}/月起</span>
          </a>
        </li>
      </ol>
      <a href="/ranking/" class="fj-sb-more">查看完整榜单（12 家）→</a>
    </div>

    <!-- D. 内容更新 -->
    <div class="fj-sb-box">
      <h3 class="fj-sb-title">内容更新</h3>
      <ul class="fj-sb-updates">
        <li v-for="art in latestArticles" :key="art.href">
          <a :href="art.href">{{ art.title }}</a>
          <span>{{ art.date }}</span>
        </li>
      </ul>
    </div>

    <!-- E. 资料说明 -->
    <div class="fj-sb-box fj-sb-box--note">
      <h3 class="fj-sb-title">资料说明</h3>
      <p class="fj-sb-note-text">
        本站坚持商业展示顺序与客观核验分离，严禁虚构测速结果与未核实报价；所有外部注册链接均以官方实时面板为准。
      </p>
      <div class="fj-sb-date">最后实际更新：2026-12-18</div>
    </div>
  </aside>
</template>

<style scoped>
.fj-sidebar {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.fj-sb-box {
  background: #ffffff;
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 16px;
}

.fj-sb-box--pole {
  border-color: var(--fj-blue);
  background: #f8fbff;
}

.fj-sb-box--note {
  background: var(--fj-bg-alt);
}

.fj-sb-title {
  margin: 0 0 12px;
  font-size: 14.5px;
  font-weight: 700;
  color: var(--fj-heading);
  list-style: none;
  cursor: pointer;
}

.fj-sb-head-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.fj-sb-nav {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 10px;
}

.fj-sb-nav a {
  display: block;
  padding: 5px 8px;
  font-size: 13.5px;
  color: var(--fj-text);
  text-decoration: none;
  border-radius: 4px;
  background: var(--fj-bg-alt);
}

.fj-sb-nav a:hover {
  color: var(--fj-blue);
  background: var(--fj-blue-soft);
}

.fj-sb-pole-id {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.fj-sb-logo {
  width: 42px;
  height: 42px;
  object-fit: contain;
  border: 1px solid var(--fj-border);
  border-radius: 6px;
  background: #ffffff;
  padding: 2px;
}

.fj-sb-pole-name {
  display: block;
  font-size: 15.5px;
  color: var(--fj-heading);
}

.fj-sb-pole-en {
  font-size: 12px;
  color: var(--fj-text-muted);
}

.fj-sb-desc {
  margin: 0 0 10px;
  font-size: 13px;
  color: var(--fj-text);
  line-height: 1.55;
}

.fj-sb-specs {
  list-style: none;
  margin: 0 0 12px;
  padding: 8px 0;
  border-top: 1px solid var(--fj-border);
  border-bottom: 1px solid var(--fj-border);
  font-size: 12.5px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fj-sb-specs span {
  color: var(--fj-text-muted);
}

.fj-sb-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.fj-sb-rank {
  list-style: none;
  margin: 0 0 10px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fj-sb-rank-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border: 1px solid var(--fj-border);
  border-radius: 5px;
  text-decoration: none;
  font-size: 13.5px;
  color: var(--fj-heading);
}

.fj-sb-rank-link:hover {
  border-color: var(--fj-blue);
  color: var(--fj-blue);
}

.fj-sb-rnum {
  font-family: var(--fj-mono);
  font-weight: 700;
  font-size: 12px;
  color: var(--fj-blue);
}

.fj-sb-rname {
  font-weight: 600;
  flex: 1;
}

.fj-sb-rprice {
  font-size: 12px;
  color: var(--fj-text-muted);
}

.fj-sb-more {
  display: inline-block;
  font-size: 13px;
  font-weight: 600;
  color: var(--fj-blue);
  text-decoration: none;
}

.fj-sb-updates {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.fj-sb-updates li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 13px;
}

.fj-sb-updates a {
  color: var(--fj-heading);
  text-decoration: none;
  font-weight: 500;
  line-height: 1.4;
}

.fj-sb-updates a:hover {
  color: var(--fj-blue);
}

.fj-sb-updates span {
  font-size: 11.5px;
  color: var(--fj-text-muted);
}

.fj-sb-note-text {
  margin: 0 0 8px;
  font-size: 12.5px;
  color: var(--fj-text);
  line-height: 1.6;
}

.fj-sb-date {
  font-size: 12px;
  font-weight: 600;
  color: var(--fj-text-muted);
}

.fj-sb-toc {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fj-sb-toc a {
  font-size: 13px;
  color: var(--fj-text);
  text-decoration: none;
  line-height: 1.45;
  display: block;
}

.fj-sb-toc a:hover {
  color: var(--fj-blue);
}

.fj-sb-toc .is-sub {
  padding-left: 12px;
  font-size: 12.5px;
  color: var(--fj-text-muted);
}
</style>
