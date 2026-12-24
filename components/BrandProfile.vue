<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../data/brands.json'
import { setRandomAffiliateHref } from '../utils/affiliate'

const props = defineProps<{
  brandId: string
}>()

const brand = computed(() => brandsData.brands.find((b) => b.id === props.brandId))
</script>

<template>
  <div v-if="brand" class="fj-bp-box" :class="{ 'is-featured': brand.isFeatured }">
    <div class="fj-bp-top">
      <div class="fj-bp-id">
        <img :src="brand.logo" :alt="`${brand.name} Logo`" width="52" height="52" class="fj-bp-logo" />
        <div>
          <div class="fj-bp-badges">
            <span class="fj-badge" :class="brand.isFeatured ? 'fj-badge--featured' : 'fj-badge--gray'">
              #{{ brand.rank }} · {{ brand.role }}
            </span>
            <span class="fj-badge fj-badge--gray">优惠码：{{ (brand as any).promoCode }}</span>
            <span class="fj-badge fj-badge--gray">核验：{{ brand.lastVerified }}</span>
          </div>
          <p class="fj-bp-tag">{{ brand.tagline }}</p>
        </div>
      </div>

      <a
        :href="brand.affiliateUrl"
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        class="fj-btn fj-btn--primary"
        @pointerdown="setRandomAffiliateHref($event, brand)"
        @click="setRandomAffiliateHref($event, brand)"
      >
        前往 {{ brand.name }} 官方注册
      </a>
    </div>

    <div class="fj-table-wrap" style="margin-top: 16px;">
      <table class="fj-table">
        <tbody>
          <tr><th>线路架构</th><td>{{ brand.fields.lineArchitecture.value }}</td></tr>
          <tr><th>套餐价格</th><td>{{ brand.fields.startingPrice.display }}</td></tr>
          <tr><th>每月流量</th><td>{{ brand.fields.monthlyTraffic.display }}</td></tr>
          <tr><th>流量倍率</th><td>{{ brand.fields.trafficMultiplier.display }}</td></tr>
          <tr><th>节点地区</th><td>{{ brand.fields.regions.display }}</td></tr>
          <tr><th>协议支持</th><td>{{ brand.fields.protocols.display }}</td></tr>
          <tr><th>客户端支持</th><td>{{ brand.fields.clients.display }}</td></tr>
          <tr><th>设备限制</th><td>{{ brand.fields.deviceLimit.display }}</td></tr>
          <tr><th>AI 与流媒体</th><td>{{ brand.fields.aiSupport.value }} ｜ {{ brand.fields.streamingSupport.value }}</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fj-bp-box {
  background: var(--fj-bg-alt);
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 18px;
  margin: 16px 0 24px;
}

.fj-bp-box.is-featured {
  border-color: var(--fj-blue);
  background: #f8fbff;
}

.fj-bp-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
}

.fj-bp-id {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 240px;
}

.fj-bp-logo {
  width: 52px;
  height: 52px;
  object-fit: contain;
  border: 1px solid var(--fj-border);
  border-radius: 6px;
  background: #ffffff;
  padding: 3px;
  flex-shrink: 0;
}

.fj-bp-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.fj-bp-tag {
  margin: 0 !important;
  font-size: 13.5px;
  color: var(--fj-text-muted);
}

.fj-bp-box th {
  width: 110px;
  background: var(--fj-bg-alt);
  color: var(--fj-heading);
  font-weight: 600;
}
</style>
