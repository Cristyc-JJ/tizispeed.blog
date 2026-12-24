<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../data/brands.json'
import plansData from '../data/plans.json'
import { setRandomAffiliateHref } from '../utils/affiliate'

const topThree = computed(() => brandsData.brands.slice(0, 3))

const getAnnualDisplay = (id: string) => {
  if (id === 'edgenova') return '限时年付 ¥89/年（不限时 ¥168/200GB）'
  if (id === 'jilianyun') return '年付 ¥172.8 起（限时体验 ¥96/年）'
  if (id === 'guangnianti') return '年付 ¥172.8 起（限时 ¥89/年）'
  return plansData.plans.find((p) => p.brandId === id)?.billingCycle || '以官网为准'
}
</script>

<template>
  <section class="fj-sec fj-sec--alt">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">2026–2027 梯子推荐前三名</h2>
      <p class="fj-sec-desc">
        边缘节点为全站唯一主推品牌；其余收录品牌按固定展示序位排列，不虚构客观测速跑分。
      </p>

      <div class="fj-top3-list">
        <article
          v-for="b in topThree"
          :key="b.id"
          class="fj-top3-row"
          :class="{ 'is-featured': b.isFeatured }"
        >
          <div class="fj-t3-head">
            <div class="fj-t3-left">
              <span class="fj-t3-rank">{{ b.rank }}</span>
              <img :src="b.logo" :alt="`${b.name} Logo`" width="42" height="42" class="fj-t3-logo" />
              <div>
                <div class="fj-t3-name-row">
                  <h3>{{ b.name }}</h3>
                  <span v-if="b.isFeatured" class="fj-badge fj-badge--featured">全站唯一主推</span>
                  <span v-else class="fj-badge fj-badge--gray">普通收录</span>
                </div>
                <p class="fj-t3-desc">{{ b.tagline }}</p>
              </div>
            </div>

            <div class="fj-t3-actions">
              <a :href="b.detailPath" class="fj-btn fj-btn--outline fj-btn--sm">{{ b.name }}评测</a>
              <a
                :href="b.affiliateUrl"
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                class="fj-btn fj-btn--primary fj-btn--sm"
                @pointerdown="setRandomAffiliateHref($event, b)"
                @click="setRandomAffiliateHref($event, b)"
              >
                官方注册
              </a>
            </div>
          </div>

          <div class="fj-t3-specs">
            <div><span>月付价格：</span><strong>¥{{ b.fields.startingPrice.value }}/月起</strong>（码 {{ (b as any).promoCode }}）</div>
            <div><span>年付/周期：</span><strong>{{ getAnnualDisplay(b.id) }}</strong></div>
            <div><span>套餐流量：</span><strong>{{ b.fields.monthlyTraffic.display }}</strong></div>
            <div><span>已核实线路：</span><strong>{{ b.fields.lineArchitecture.shortLabel }}</strong></div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fj-top3-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.fj-top3-row {
  background: #ffffff;
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 18px 20px;
  box-shadow: var(--fj-shadow);
}

.fj-top3-row.is-featured {
  border-color: var(--fj-blue);
  background: linear-gradient(180deg, #f8fbff 0%, #ffffff 100%);
}

.fj-t3-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--fj-border);
}

.fj-t3-left {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  flex: 1;
  min-width: 240px;
}

.fj-t3-rank {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: var(--fj-bg-subtle);
  color: var(--fj-heading);
  font-weight: 800;
  font-size: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

.fj-top3-row.is-featured .fj-t3-rank {
  background: var(--fj-blue);
  color: #ffffff;
}

.fj-t3-logo {
  width: 42px;
  height: 42px;
  object-fit: contain;
  border-radius: 6px;
  border: 1px solid var(--fj-border);
  background: #ffffff;
  padding: 2px;
  flex-shrink: 0;
}

.fj-t3-name-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.fj-t3-name-row h3 {
  margin: 0;
  font-size: 1.08rem;
  font-weight: 700;
  color: var(--fj-heading);
}

.fj-t3-desc {
  margin: 0;
  font-size: 13.5px;
  color: var(--fj-text-muted);
  line-height: 1.55;
}

.fj-t3-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.fj-t3-specs {
  padding-top: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 20px;
  font-size: 13.5px;
  color: var(--fj-text);
}

.fj-t3-specs span {
  color: var(--fj-text-muted);
}

@media (max-width: 720px) {
  .fj-t3-specs {
    grid-template-columns: 1fr;
  }
  .fj-t3-actions {
    width: 100%;
  }
  .fj-t3-actions .fj-btn {
    flex: 1;
  }
}
</style>
