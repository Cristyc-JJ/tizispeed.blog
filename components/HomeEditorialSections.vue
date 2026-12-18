<script setup lang="ts">
import { ref } from 'vue'
import updatesData from '../data/updates.json'

const openFaq = ref<number | null>(0)

const faqs = [
  { q: '梯子推荐榜的 1 至 12 名是按测速排名的吗？', a: '不是。本站明确区分固定商业展示顺序与客观核验维度。第 1 名边缘节点为全站唯一主推，其余 11 家按固定顺序展示，严禁因推广链接虚构测速跑分。' },
  { q: '2026–2027 年选择梯子大概多少钱一个月？', a: '从本站已核实的 12 家品牌来看，入门月付区间集中在 ¥15/月 至 ¥25/月（如快狸、可信云 ¥15 起，极连云、光年梯 ¥18 起，边缘节点 ¥22 起并用码 xk808 折后约 ¥17.6）。' },
  { q: 'IEPL、IPLC 和 BGP 中转有什么区别？', a: 'BGP 中转主要优化国内电信/联通/移动三网接入；IEPL 与 IPLC 属于跨境内网专线，不走公网拥堵出口，晚高峰稳定性更强但成本也更高。' },
  { q: '为什么首次购买建议先选月付？', a: '跨境网络体验高度依赖你本地宽带运营商、所在城市和晚高峰负载。先月付实测 1 个周期确认稳定性，再考虑季付或年付更稳妥。' },
  { q: '购买后如何在 Windows、Mac 或 iPhone 上使用？', a: 'Windows 与 macOS 推荐使用 Clash Verge Rev 或 Mihomo Party，iPhone 推荐使用 Shadowrocket，Android 可使用 Clash Meta for Android。可查看本站客户端教程按步骤导入订阅。' }
]
</script>

<template>
  <!-- 09 品牌资料更新 -->
  <section class="fj-sec fj-sec--alt">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">品牌资料更新记录</h2>
      <p class="fj-sec-desc">仅记录实际核实的品牌档案与系统更新，不虚构任何未发生的测速或日期。</p>
      <ul class="fj-update-list">
        <li v-for="(u, i) in updatesData.updates" :key="i">
          <span class="fj-upd-date">{{ u.date }}</span>
          <strong>{{ u.type }}</strong>：{{ u.summary }}
        </li>
      </ul>
    </div>
  </section>

  <!-- 10 新手选购指南 -->
  <section class="fj-sec">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">新手选购梯子六步指南</h2>
      <ol class="fj-steps-list">
        <li><strong>确认使用需求</strong>：明确主要用于网页检索、AI 工具、4K 视频还是跨端办公。</li>
        <li><strong>估算每月流量</strong>：日常网页与 AI 约 50–100GB/月；高频视频建议 200GB 以上。</li>
        <li><strong>对比套餐与倍率</strong>：使用 <a href="/price/">套餐成本计算器</a> 核算每 GB 单价，留意是否 1x 倍率。</li>
        <li><strong>先月付测试</strong>：首次购买优先选月付，在工作日 20:30–22:30 实测本地宽带表现。</li>
        <li><strong>选择对应客户端</strong>：按设备系统安装 Clash Verge Rev、Shadowrocket 或 Mihomo 客户端。</li>
        <li><strong>导入订阅开启规则模式</strong>：从面板复制订阅链接导入，日常保持规则（Rule）模式即可。</li>
      </ol>
    </div>
  </section>

  <!-- 11 排名方法与资料来源 -->
  <section class="fj-sec fj-sec--alt">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">排名方法与资料来源说明</h2>
      <div class="fj-method-box">
        <p>
          <strong>1. 商业展示与客观评价分离</strong>：首页与排行榜展示的 01–12 序位为全站固定商业展示顺序，其中「边缘节点」为全站唯一首页主推，其余 11 家为普通收录品牌。商业展示顺序不等同于客观测速排名。
        </p>
        <p>
          <strong>2. 资料核验与来源</strong>：12 家品牌的官方注册链接、优惠码、月付起价、基础流量、线路架构与协议支持均参考自站长关联参考站（fanqiangjichang.cc、jichangssr.vip）及各品牌官方注册入口。未公开具体月流量档位的品牌已如实标注「以官网为准 / 待核实」，不手工编造数据。
        </p>
        <p>
          <strong>3. 推广披露</strong>：外部注册链接均保留原始推广参数并标注 <code>rel="sponsored nofollow noopener noreferrer"</code>，点击前往后请以目标官网实时结算页为准。
        </p>
      </div>
    </div>
  </section>

  <!-- 12 FAQ -->
  <section class="fj-sec">
    <div class="fj-wrap">
      <h2 class="fj-sec-title">梯子推荐常见问题 FAQ</h2>
      <div class="fj-faq-list">
        <div v-for="(item, idx) in faqs" :key="idx" class="fj-faq-item">
          <button type="button" class="fj-faq-btn" :aria-expanded="openFaq === idx" @click="openFaq = openFaq === idx ? null : idx">
            <span>{{ item.q }}</span>
            <span>{{ openFaq === idx ? '−' : '+' }}</span>
          </button>
          <div v-show="openFaq === idx" class="fj-faq-ans">
            <p>{{ item.a }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fj-update-list {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fj-upd-date {
  display: inline-block;
  font-family: var(--fj-mono);
  font-size: 12.5px;
  color: var(--fj-text-muted);
  margin-right: 8px;
}

.fj-steps-list {
  margin: 0;
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 780px;
}

.fj-method-box {
  background: #ffffff;
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  padding: 20px 22px;
}

.fj-method-box p {
  margin: 0 0 12px;
}

.fj-method-box p:last-child {
  margin-bottom: 0;
}

.fj-faq-list {
  border: 1px solid var(--fj-border);
  border-radius: var(--fj-radius);
  background: #ffffff;
}

.fj-faq-item {
  border-bottom: 1px solid var(--fj-border);
}

.fj-faq-item:last-child {
  border-bottom: none;
}

.fj-faq-btn {
  width: 100%;
  padding: 15px 18px;
  border: none;
  background: transparent;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  text-align: left;
  font-size: 15px;
  font-weight: 600;
  color: var(--fj-heading);
  cursor: pointer;
}

.fj-faq-ans {
  padding: 0 18px 16px;
}

.fj-faq-ans p {
  margin: 0;
  font-size: 14.5px;
  color: var(--fj-text);
  line-height: 1.7;
}
</style>
