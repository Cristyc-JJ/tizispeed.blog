<script setup lang="ts">
import { computed, ref } from 'vue'
import plansData from '../data/plans.json'

const brandId = ref('edgenova')
const price = ref(22)
const gb = ref(120)
const months = ref(1)
const usage = ref(90)

const rec = computed(() => plansData.plans.find((p) => p.brandId === brandId.value) || plansData.plans[0])

const onChangeBrand = () => {
  if (rec.value.priceCny) price.value = rec.value.priceCny
  if (rec.value.trafficGb) gb.value = rec.value.trafficGb
}

const monthlyCost = computed(() => (price.value > 0 && months.value > 0 ? price.value / months.value : 0))
const perGb = computed(() => (gb.value > 0 ? monthlyCost.value / gb.value : 0))
const per10Gb = computed(() => perGb.value * 10)
const yearCost = computed(() => monthlyCost.value * 12)
const ratio = computed(() => (gb.value > 0 ? Math.min(999, (usage.value / gb.value) * 100) : 0))
</script>

<template>
  <div class="fj-calc-box">
    <div class="fj-calc-grid">
      <div class="fj-cf">
        <label for="fj-cb-sel">关联品牌套餐</label>
        <select id="fj-cb-sel" v-model="brandId" @change="onChangeBrand">
          <option v-for="p in plansData.plans" :key="p.brandId" :value="p.brandId">
            {{ p.brandName }}（{{ p.priceCny ? `¥${p.priceCny}起` : '待核实' }} / {{ p.trafficGb ? `${p.trafficGb}GB` : '以官网为准' }}）
          </option>
        </select>
      </div>
      <div class="fj-cf">
        <label for="fj-c-price">套餐周期总价（元）</label>
        <input id="fj-c-price" v-model.number="price" type="number" min="1" step="0.5" />
      </div>
      <div class="fj-cf">
        <label for="fj-c-cycle">付款周期</label>
        <select id="fj-c-cycle" v-model.number="months">
          <option :value="1">月付（1 个月）</option>
          <option :value="3">季付（3 个月）</option>
          <option :value="6">半年付（6 个月）</option>
          <option :value="12">年付（12 个月）</option>
        </select>
      </div>
      <div class="fj-cf">
        <label for="fj-c-gb">每月可用流量（GB）</label>
        <input id="fj-c-gb" v-model.number="gb" type="number" min="1" step="10" />
      </div>
      <div class="fj-cf">
        <label for="fj-c-use">预计月实际用量（GB）</label>
        <input id="fj-c-use" v-model.number="usage" type="number" min="0" step="5" />
      </div>
    </div>

    <div class="fj-table-wrap" style="margin-top: 14px;">
      <table class="fj-table">
        <thead>
          <tr>
            <th>每 GB 成本</th>
            <th>每 10GB 成本</th>
            <th>年度支出估算</th>
            <th>流量使用比例</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>¥ {{ perGb.toFixed(3) }}</strong></td>
            <td><strong>¥ {{ per10Gb.toFixed(2) }}</strong></td>
            <td><strong>¥ {{ yearCost.toFixed(2) }}</strong></td>
            <td><strong>{{ ratio.toFixed(1) }}%</strong></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.fj-calc-box {
  background: var(--fj-bg-alt);
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 18px;
  margin: 18px 0 26px;
}

.fj-calc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.fj-cf {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.fj-cf label {
  font-size: 13px;
  font-weight: 600;
  color: var(--fj-heading);
}

.fj-cf input,
.fj-cf select {
  padding: 8px 10px;
  border: 1px solid var(--fj-border-strong);
  border-radius: var(--fj-radius-sm);
  background: #ffffff;
  color: var(--fj-heading);
  font-size: 14px;
}

@media (max-width: 720px) {
  .fj-calc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
