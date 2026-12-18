<template>
  <footer class="fj-footer">
    <div class="fj-wrap">
      <div class="fj-footer-top">
        <div class="fj-footer-about">
          <strong>梯子极速 (tizispeed.blog)</strong>
          <p>
            专注中文梯子推荐、12 家主流品牌套餐价格与流量核验、线路架构科普与客户端配置教程。商业展示与客观核验分离，严禁虚构测速与价格。
          </p>
        </div>

        <div class="fj-footer-cols">
          <div>
            <h4>品牌与榜单</h4>
            <ul>
              <li><a href="/ranking/">梯子排行榜（12 家）</a></li>
              <li><a href="/brands/edgenova">主推：边缘节点</a></li>
              <li><a href="/brands/">全部品牌测评</a></li>
              <li><a href="/compare/">品牌优缺点对比</a></li>
            </ul>
          </div>
          <div>
            <h4>选购与指南</h4>
            <ul>
              <li><a href="/2026/">2026 梯子推荐</a></li>
              <li><a href="/2027/">2027 梯子推荐</a></li>
              <li><a href="/price/">便宜梯子与成本计算</a></li>
              <li><a href="/stable/">性价比与稳定梯子</a></li>
            </ul>
          </div>
          <div>
            <h4>教程与知识</h4>
            <ul>
              <li><a href="/beginner/">新手选购指南</a></li>
              <li><a href="/clients/">客户端使用教程</a></li>
              <li><a href="/tutorials/">分流与模式教程</a></li>
              <li><a href="/knowledge/">梯子线路知识</a></li>
              <li><a href="/troubleshooting/">故障排查手册</a></li>
              <li><a href="/faq/">常见问题 FAQ</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="fj-footer-bottom">
        <div class="fj-footer-legal">
          <a href="/about/">关于本站</a>
          <a href="/about/privacy">隐私政策</a>
          <a href="/about/terms">服务条款</a>
          <a href="/about/disclaimer">免责声明</a>
          <a href="/about/correction">内容纠错</a>
          <a href="/about/updates">更新记录</a>
          <a href="/sitemap.xml" target="_blank">Sitemap</a>
        </div>
        <p>© 2026–2027 梯子极速 (tizispeed.blog) · 仅供网络技术参考，请遵守所在地法律法规。</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.fj-footer {
  background: var(--fj-bg-alt);
  border-top: 1px solid var(--fj-border);
  padding: 40px 0 24px;
  font-size: 13.5px;
  color: var(--fj-text-muted);
}

.fj-footer-top {
  display: grid;
  grid-template-columns: 1.2fr 1.8fr;
  gap: 32px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--fj-border);
}

.fj-footer-about strong {
  display: block;
  font-size: 15px;
  color: var(--fj-heading);
  margin-bottom: 8px;
}

.fj-footer-about p {
  margin: 0;
  line-height: 1.7;
}

.fj-footer-cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.fj-footer-cols h4 {
  margin: 0 0 10px;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--fj-heading);
}

.fj-footer-cols ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.fj-footer-cols a {
  color: var(--fj-text-muted);
  text-decoration: none;
}

.fj-footer-cols a:hover {
  color: var(--fj-blue);
}

.fj-footer-bottom {
  padding-top: 18px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
}

.fj-footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.fj-footer-legal a {
  color: var(--fj-text-muted);
  text-decoration: none;
}

.fj-footer-legal a:hover {
  color: var(--fj-blue);
}

.fj-footer-bottom p {
  margin: 0;
}

@media (max-width: 820px) {
  .fj-footer-top {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

@media (max-width: 540px) {
  .fj-footer-cols {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
