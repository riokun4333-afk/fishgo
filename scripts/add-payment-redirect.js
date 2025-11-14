const fs = require('fs');
const path = require('path');

// 所有需要添加支付重定向的网站（除了middleway本身）
const sites = [
  'fk112', 'tu213', 'tupian', 'yun187', 
  'pay', 'submax', 'jm273', 'sf312', 'sg155', 'sim103', 'zj211'
];

console.log('为所有网站添加支付重定向脚本...\n');

// 支付重定向脚本
const redirectScript = `<script>
(function() {
  // 拦截所有可能的支付跳转
  const originalOpen = window.open;
  window.open = function(...args) {
    const url = args[0] || '';
    // 如果是支付相关的URL，重定向到 /middleway
    if (url && (
      url.includes('pay') || 
      url.includes('checkout') || 
      url.includes('order') || 
      url.includes('submit') ||
      url.includes('confirm')
    )) {
      args[0] = '/middleway';
    }
    return originalOpen.apply(this, args);
  };
  
  // 拦截点击事件
  document.addEventListener('click', function(e) {
    const target = e.target.closest('a, button');
    if (!target) return;
    
    const text = target.textContent || target.innerText || '';
    const href = target.getAttribute('href') || '';
    
    // 如果是支付、下单、购买等按钮
    if (text.match(/支付|下单|购买|提交|确认|pay|buy|order|submit|checkout/i)) {
      e.preventDefault();
      e.stopPropagation();
      window.location.href = '/middleway';
    }
  }, true);
  
  // 拦截表单提交
  document.addEventListener('submit', function(e) {
    const form = e.target;
    const action = form.getAttribute('action') || '';
    
    if (action.includes('pay') || action.includes('order') || action.includes('checkout')) {
      e.preventDefault();
      window.location.href = '/middleway';
    }
  }, true);
})();
</script>`;

sites.forEach(site => {
  const htmlPath = path.join(__dirname, '..', 'public', site, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${site}/index.html 不存在，跳过`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 检查是否已经有支付重定向脚本
  if (html.includes('拦截所有可能的支付跳转')) {
    console.log(`ℹ️  ${site}: 已有支付重定向脚本`);
    return;
  }
  
  // 在 </body> 标签前插入脚本
  html = html.replace(/<\/body>/i, `${redirectScript}</body>`);
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`✅ ${site}: 已添加支付重定向脚本`);
  } else {
    console.log(`❌ ${site}: 添加失败（可能没有 </body> 标签）`);
  }
});

console.log('\n所有网站的支付重定向脚本已添加！');
console.log('\n刷新浏览器后，所有"支付"、"下单"、"购买"等按钮都会跳转到 /middleway');

