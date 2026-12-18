<template>
  <section class="fj-hero">
    <h1 class="fj-hero-h1">2026-2027 梯子推荐榜：12 家主流梯子品牌评测、价格与线路对比</h1>
    <p class="fj-hero-sub">
      梯子极速整理 12 家主流品牌的套餐价格、月度流量、网络线路、节点地区与客户端信息，提供品牌评测、横向比较和选购指南，帮助你根据预算和实际使用需求选择合适的网络服务。
    </p>
    <ul class="fj-hero-meta">
      <li>品牌收录数量：12 家</li>
      <li>品牌资料持续更新</li>
      <li>套餐信息以官方最新页面为准</li>
    </ul>
    <div class="fj-hero-actions">
      <a href="/ranking/" class="fj-btn fj-btn--primary">查看梯子推荐榜</a>
      <a href="/compare/" class="fj-btn fj-btn--outline">查看品牌对比</a>
    </div>
  </section>
</template>

<style scoped>
.fj-hero {
  background: #ffffff;
  padding: 0 0 26px;
  border-bottom: 1px solid var(--fj-border);
}

.fj-hero-h1 {
  margin: 0 0 12px;
  font-size: 1.85rem;
  font-weight: 800;
  color: var(--fj-heading);
  line-height: 1.3;
}

.fj-hero-sub {
  margin: 0 0 14px;
  font-size: 0.98rem;
  color: var(--fj-text);
  line-height: 1.75;
}

.fj-hero-meta {
  margin: 0 0 18px;
  padding: 0;
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  font-size: 13.5px;
  color: var(--fj-text-muted);
}

.fj-hero-meta li::before {
  content: "• ";
  color: var(--fj-blue);
  font-weight: 700;
}

.fj-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 640px) {
  .fj-hero {
    padding-bottom: 20px;
  }
  .fj-hero-h1 {
    font-size: 1.42rem;
  }
}
</style>
