<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../data/brands.json'
import { setRandomAffiliateHref } from '../utils/affiliate'

const featuredBrands = computed(() => brandsData.brands.slice(0, 6))

const getProsCons = (id: string) => {
  const map: Record<string, { pros: string; cons: string }> = {
    edgenova: { pros: '全线 IPLC 专线、1x 倍率、不限设备、200+ 节点，另有 ¥89 限时年付及不限时大包。', cons: '标准月付 ¥22 起（用码 xk808 约 ¥17.6），门槛略高于 ¥15 档入门机场。' },
    jilianyun: { pros: '全 IPLC + 多站 BGP，100GB–1TB 全梯度齐全，1x 倍率且不限客户端数。', cons: '大容量与长周期优惠需核对具体重置规则。' },
    guangnianti: { pros: '支持 VLESS / Trojan / Hysteria2 现代协议，1x 倍率不限设备，可选独享私人专线。', cons: '独享私人专线 ¥680/月定位高端，普通用户选共享档即可。' },
    sujie: { pros: '月/季/半年/年四周期价格公开，150GB–1200GB 大流量梯度完整，支持 PS/Xbox 主机。', cons: '月付 ¥25 起（150GB），适合中大流量需求用户。' },
    kuaili: { pros: 'BGP 三网优化 + 专线备份，¥15/50GB 起步门槛低，250GB 标准版 ¥35 性价比突出。', cons: '不同节点倍率与官方实时优惠需在面板确认。' },
    kexinyun: { pros: '强调无日志与隐私优先，支持 VLESS/Trojan，¥15/60GB 低门槛 IEPL 专线。', cons: '110+ 节点规模略小于 200+ 节点大型机场。' }
  }
  return map[id] || { pros: '已核实基础线路与客户端支持。', cons: '具体流量档位以官网实时面板为准。' }
}
</script>

<template>
  <section class="fj-sec fj-sec--alt">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">推荐品牌详细介绍</h2>
      <p class="fj-sec-desc">以下按纵向结构整理重点收录品牌的详细参数、优势与局限；全部 12 家品牌请查看下方完整榜单或品牌测评栏目。</p>

      <div class="fj-details-list">
        <article
          v-for="b in featuredBrands"
          :key="b.id"
          class="fj-detail-item"
          :class="{ 'is-featured': b.isFeatured }"
        >
          <div class="fj-di-header">
            <div class="fj-di-title">
              <span class="fj-di-num">#{{ b.rank }}</span>
              <img :src="b.logo" :alt="`${b.name} Logo`" width="36" height="36" loading="lazy" class="fj-di-logo" />
              <h3>{{ b.name }}（{{ b.enName }}）</h3>
              <span v-if="b.isFeatured" class="fj-badge fj-badge--featured">全站唯一主推</span>
            </div>
            <div class="fj-di-links">
              <a :href="b.detailPath" class="fj-btn fj-btn--outline fj-btn--sm">完整评测</a>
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

          <p class="fj-di-intro">{{ b.tagline }}</p>

          <dl class="fj-di-grid">
            <div><dt>套餐价格</dt><dd>{{ b.fields.startingPrice.display }}</dd></div>
            <div><dt>每月流量</dt><dd>{{ b.fields.monthlyTraffic.display }}</dd></div>
            <div><dt>线路架构</dt><dd>{{ b.fields.lineArchitecture.value }}</dd></div>
            <div><dt>节点地区</dt><dd>{{ b.fields.regions.display }}</dd></div>
            <div><dt>客户端与设备</dt><dd>{{ b.fields.clients.display }} ｜ {{ b.fields.deviceLimit.display }}</dd></div>
            <div><dt>优势</dt><dd>{{ getProsCons(b.id).pros }}</dd></div>
            <div><dt>局限</dt><dd>{{ getProsCons(b.id).cons }}</dd></div>
          </dl>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fj-details-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.fj-detail-item {
  background: #ffffff;
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 20px;
}

.fj-detail-item.is-featured {
  border-color: var(--fj-blue);
}

.fj-di-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--fj-border);
  margin-bottom: 12px;
}

.fj-di-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.fj-di-num {
  font-weight: 800;
  color: var(--fj-blue);
  font-size: 1rem;
}

.fj-di-logo {
  width: 36px;
  height: 36px;
  object-fit: contain;
  border: 1px solid var(--fj-border);
  border-radius: 6px;
  padding: 2px;
}

.fj-di-title h3 {
  margin: 0;
  font-size: 1.08rem;
  color: var(--fj-heading);
}

.fj-di-links {
  display: flex;
  gap: 8px;
}

.fj-di-intro {
  margin: 0 0 14px;
  font-size: 14.5px;
  color: var(--fj-text);
}

.fj-di-grid {
  margin: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px 20px;
  font-size: 13.5px;
}

.fj-di-grid > div {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px dashed var(--fj-border);
}

.fj-di-grid dt {
  color: var(--fj-text-muted);
  font-weight: 600;
}

.fj-di-grid dd {
  margin: 0;
  color: var(--fj-text);
}

@media (max-width: 767px) {
  .fj-di-grid {
    grid-template-columns: 1fr;
  }
  .fj-di-links {
    width: 100%;
  }
  .fj-di-links .fj-btn {
    flex: 1;
  }
}
</style>
