const fs = require('fs');
const path = require('path');

// 所有需要修复的网站
const sites = [
  'fk112', 'tu213', 'tupian', 'yun187', 
  'pay', 'submax', 'jm273', 'sf312', 'sg155', 'sim103', 'zj211'
];

console.log('搜索并修复所有网站的支付链接...\n');

sites.forEach(site => {
  const htmlPath = path.join(__dirname, '..', 'public', site, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${site}/index.html 不存在，跳过`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 搜索所有可能的支付相关链接
  const paymentPatterns = [
    // 常见的支付跳转模式
    /href=["']([^"']*(?:pay|payment|checkout|order|buy)[^"']*)["']/gi,
    /window\.location\.href\s*=\s*["']([^"']+)["']/g,
    /window\.open\(["']([^"']+)["']/g,
  ];
  
  console.log(`\n${site}:`);
  let foundLinks = [];
  
  paymentPatterns.forEach(pattern => {
    const matches = html.match(pattern) || [];
    foundLinks = foundLinks.concat(matches);
  });
  
  if (foundLinks.length > 0) {
    console.log(`  找到 ${foundLinks.length} 个可能的链接（显示前5个）:`);
    foundLinks.slice(0, 5).forEach((link, i) => {
      console.log(`    ${i + 1}. ${link.substring(0, 100)}`);
    });
  } else {
    console.log(`  未找到明显的支付链接`);
  }
  
  // 修复所有支付相关的链接为 /middleway
  // 注意：保留 # 锚点，只替换实际的URL
  html = html.replace(/href=["']([^"']*(?:\/pay|payment|checkout|order|submit)[^"'#]*)["']/gi, 'href="/middleway"');
  html = html.replace(/window\.location\.href\s*=\s*["']([^"']*(?:pay|payment|checkout|order)[^"']*)["']/gi, 'window.location.href="/middleway"');
  html = html.replace(/window\.open\(["']([^"']*(?:pay|payment|checkout|order)[^"']*)["']/gi, 'window.open("/middleway"');
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`  ✅ 已修复支付链接`);
  }
});

console.log('\n所有网站的支付链接检查完成！');
console.log('\n注意：如果支付跳转是在JavaScript文件中动态生成的，需要进一步修复。');

