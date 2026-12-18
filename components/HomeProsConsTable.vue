<script setup lang="ts">
import { computed } from 'vue'
import brandsData from '../data/brands.json'

const topBrands = computed(() => brandsData.brands.slice(0, 6))
</script>

<template>
  <section class="fj-sec">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">品牌优缺点与核心参数对比</h2>
      <p class="fj-sec-desc">用简洁表格横向对照前 6 名重点品牌的起步价格、月流量、线路架构与适用场景。</p>

      <div class="fj-table-wrap">
        <table class="fj-table">
          <thead>
            <tr>
              <th>品牌</th>
              <th>起步月付</th>
              <th>基础流量</th>
              <th>线路架构</th>
              <th>设备限制</th>
              <th>适用场景</th>
              <th>详情</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="b in topBrands" :key="b.id">
              <td>
                <strong>{{ b.name }}</strong>
                <span v-if="b.isFeatured" class="fj-badge fj-badge--featured" style="margin-left: 6px;">主推</span>
              </td>
              <td>¥{{ b.fields.startingPrice.value }}/月起</td>
              <td>{{ b.fields.monthlyTraffic.value ? `${b.fields.monthlyTraffic.value} GB/月` : '以官网为准' }}</td>
              <td>{{ b.fields.lineArchitecture.shortLabel }}</td>
              <td>{{ b.fields.deviceLimit.display }}</td>
              <td>{{ b.fields.targetAudience.value }}</td>
              <td><a :href="b.detailPath">评测</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
