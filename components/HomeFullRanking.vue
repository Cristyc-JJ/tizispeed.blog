<script setup lang="ts">
import { computed, ref } from 'vue'
import brandsData from '../data/brands.json'
import { setRandomAffiliateHref } from '../utils/affiliate'

withDefaults(defineProps<{
  showSectionWrap?: boolean
}>(), {
  showSectionWrap: true
})

const filter = ref<'all' | 'iplc' | 'iepl' | 'bgp'>('all')

const list = computed(() => {
  if (filter.value === 'all') return brandsData.brands
  return brandsData.brands.filter((b) => b.fields.lineArchitecture.value.toLowerCase().includes(filter.value))
})
</script>

<template>
  <component :is="showSectionWrap ? 'section' : 'div'" :class="showSectionWrap ? 'fj-sec' : ''">
    <div :class="showSectionWrap ? 'fj-wrap' : ''">
      <template v-if="showSectionWrap">
        <h2 class="fj-sec-title">完整品牌排行榜（全部 12 家）</h2>
        <p class="fj-sec-desc">
          以下 1–12 名为固定商业展示序位（边缘节点为唯一主推），不代表已经完成的客观测速排名；点击品牌名称可进入独立完整档案。
        </p>
      </template>

      <div class="fj-rank-filters">
        <button type="button" class="fj-fbtn" :class="{ 'is-on': filter === 'all' }" @click="filter = 'all'">全部 12 家</button>
        <button type="button" class="fj-fbtn" :class="{ 'is-on': filter === 'iplc' }" @click="filter = 'iplc'">含 IPLC 专线</button>
        <button type="button" class="fj-fbtn" :class="{ 'is-on': filter === 'iepl' }" @click="filter = 'iepl'">含 IEPL 专线</button>
        <button type="button" class="fj-fbtn" :class="{ 'is-on': filter === 'bgp' }" @click="filter = 'bgp'">含 BGP 架构</button>
      </div>

      <div class="fj-table-wrap">
        <table class="fj-table">
          <thead>
            <tr>
              <th>序位</th>
              <th>品牌</th>
              <th>月付起价</th>
              <th>流量参考</th>
              <th>线路架构</th>
              <th>优惠码</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in list" :key="b.id" :class="{ 'fj-row-featured': b.isFeatured }">
              <td><strong>{{ b.rank }}</strong></td>
              <td>
                <div class="fj-tbl-brand">
                  <img :src="b.logo" :alt="`${b.name} Logo`" width="28" height="28" loading="lazy" class="fj-tbl-logo" />
                  <div>
                    <a :href="b.detailPath">{{ b.name }}</a>
                    <span v-if="b.isFeatured" class="fj-badge fj-badge--featured" style="margin-left: 6px;">主推</span>
                  </div>
                </div>
              </td>
              <td>¥{{ b.fields.startingPrice.value }}/月起</td>
              <td>{{ b.fields.monthlyTraffic.value ? `${b.fields.monthlyTraffic.value} GB 起` : '以官网为准' }}</td>
              <td>{{ b.fields.lineArchitecture.shortLabel }}</td>
              <td><code>{{ (b as any).promoCode }}</code></td>
              <td>
                <div class="fj-tbl-ops">
                  <a :href="b.detailPath">详情</a>
                  <a
                    :href="b.affiliateUrl"
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    class="fj-btn fj-btn--primary fj-btn--sm"
                    @pointerdown="setRandomAffiliateHref($event, b)"
                    @click="setRandomAffiliateHref($event, b)"
                  >
                    官网
                  </a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </component>
</template>

<style scoped>
.fj-rank-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.fj-fbtn {
  padding: 6px 14px;
  border: 1px solid var(--fj-border-strong);
  border-radius: var(--fj-radius-sm);
  background: #ffffff;
  color: var(--fj-text);
  font-size: 13.5px;
  font-weight: 500;
  cursor: pointer;
}

.fj-fbtn.is-on {
  background: var(--fj-blue);
  border-color: var(--fj-blue);
  color: #ffffff;
}

.fj-row-featured {
  background: #f8fbff;
}

.fj-tbl-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}

.fj-tbl-logo {
  width: 28px;
  height: 28px;
  object-fit: contain;
  border: 1px solid var(--fj-border);
  border-radius: 4px;
  background: #ffffff;
}

.fj-tbl-ops {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
