<script setup lang="ts">
import { computed, ref } from 'vue'
import brandsData from '../data/brands.json'
import plansData from '../data/plans.json'
import { setRandomAffiliateHref } from '../utils/affiliate'

const idA = ref('edgenova')
const idB = ref('jilianyun')
const idC = ref('guangnianti')

const picked = computed(() => {
  const ids = Array.from(new Set([idA.value, idB.value, idC.value].filter(Boolean)))
  return ids.map((id) => brandsData.brands.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => Boolean(b))
})

const getCycle = (id: string) => plansData.plans.find((p) => p.brandId === id)?.billingCycle || '以官网为准'
</script>

<template>
  <div class="fj-cmp-wrap">
    <div class="fj-cmp-controls">
      <div class="fj-cmp-field">
        <label for="fj-ca">对比品牌 1</label>
        <select id="fj-ca" v-model="idA">
          <option v-for="b in brandsData.brands" :key="`a-${b.id}`" :value="b.id">#{{ b.rank }} {{ b.name }}</option>
        </select>
      </div>
      <div class="fj-cmp-field">
        <label for="fj-cb">对比品牌 2</label>
        <select id="fj-cb" v-model="idB">
          <option v-for="b in brandsData.brands" :key="`b-${b.id}`" :value="b.id">#{{ b.rank }} {{ b.name }}</option>
        </select>
      </div>
      <div class="fj-cmp-field">
        <label for="fj-cc">对比品牌 3（可选）</label>
        <select id="fj-cc" v-model="idC">
          <option value="">仅对比两家</option>
          <option v-for="b in brandsData.brands" :key="`c-${b.id}`" :value="b.id">#{{ b.rank }} {{ b.name }}</option>
        </select>
      </div>
    </div>

    <div class="fj-table-wrap">
      <table class="fj-table">
        <thead>
          <tr>
            <th>对比项目</th>
            <th v-for="b in picked" :key="`th-${b.id}`">
              #{{ b.rank }} {{ b.name }} (<a :href="b.detailPath">详情</a>)
            </th>
          </tr>
        </thead>
        <tbody>
          <tr><th>月付价格</th><td v-for="b in picked" :key="`p-${b.id}`">{{ b.fields.startingPrice.display }}</td></tr>
          <tr><th>每月流量</th><td v-for="b in picked" :key="`t-${b.id}`">{{ b.fields.monthlyTraffic.display }}</td></tr>
          <tr><th>线路架构</th><td v-for="b in picked" :key="`l-${b.id}`">{{ b.fields.lineArchitecture.value }}</td></tr>
          <tr><th>支持协议</th><td v-for="b in picked" :key="`pr-${b.id}`">{{ b.fields.protocols.display }}</td></tr>
          <tr><th>客户端</th><td v-for="b in picked" :key="`cl-${b.id}`">{{ b.fields.clients.display }}</td></tr>
          <tr><th>节点地区</th><td v-for="b in picked" :key="`rg-${b.id}`">{{ b.fields.regions.display }}</td></tr>
          <tr><th>设备限制</th><td v-for="b in picked" :key="`dv-${b.id}`">{{ b.fields.deviceLimit.display }}</td></tr>
          <tr><th>套餐周期</th><td v-for="b in picked" :key="`cy-${b.id}`">{{ getCycle(b.id) }}</td></tr>
          <tr>
            <th>官方入口</th>
            <td v-for="b in picked" :key="`lk-${b.id}`">
              <a :href="b.affiliateUrl" target="_blank" rel="sponsored nofollow noopener noreferrer" class="fj-btn fj-btn--primary fj-btn--sm" @pointerdown="setRandomAffiliateHref($event, b)" @click="setRandomAffiliateHref($event, b)">前往注册</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fj-cmp-wrap {
  margin: 18px 0 28px;
}

.fj-cmp-controls {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 14px;
}

.fj-cmp-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fj-cmp-field label {
  font-size: 13px;
  font-weight: 600;
  color: var(--fj-heading);
}

.fj-cmp-field select {
  padding: 8px 10px;
  border: 1px solid var(--fj-border-strong);
  border-radius: var(--fj-radius-sm);
  background: #ffffff;
  color: var(--fj-heading);
  font-size: 14px;
}

@media (max-width: 720px) {
  .fj-cmp-controls {
    grid-template-columns: 1fr;
  }
}
</style>
