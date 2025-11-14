const fs = require('fs');
const path = require('path');

console.log('=== 最终路径修复检查 ===\n');

// 所有网站
const allSites = [
  'fk112', 'tu213', 'tupian', 'yun187', 'middleway', 
  'pay', 'submax', 'jm273', 'sf312', 'sg155', 'sim103', 'zj211'
];

console.log('1. 检查并修复 HTML 文件中的所有路径...\n');

allSites.forEach(site => {
  const htmlPath = path.join(__dirname, '..', 'public', site, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`  ⚠️  ${site}: index.html 不存在`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  let changes = [];
  
  // 检查并修复所有可能的路径格式
  const patterns = [
    { from: /src=(["'])\/static\//g, to: `src=$1/${site}/static/`, name: '/static/' },
    { from: /href=(["'])\/static\//g, to: `href=$1/${site}/static/`, name: 'href /static/' },
    { from: /url\(["']?\/static\//g, to: `url(/${site}/static/`, name: 'url(/static/' },
    { from: /src=(["'])static\//g, to: `src=$1/${site}/static/`, name: 'static/' },
    { from: /href=(["'])static\//g, to: `href=$1/${site}/static/`, name: 'href static/' },
    { from: /src=(["'])\/assets\//g, to: `src=$1/${site}/assets/`, name: '/assets/' },
    { from: /href=(["'])\/assets\//g, to: `href=$1/${site}/assets/`, name: 'href /assets/' },
    { from: /src=(["'])assets\//g, to: `src=$1/${site}/assets/`, name: 'assets/' },
  ];
  
  patterns.forEach(pattern => {
    const before = html;
    html = html.replace(pattern.from, pattern.to);
    if (html !== before) {
      changes.push(pattern.name);
    }
  });
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`  ✅ ${site.padEnd(12)}: 修复了 ${changes.join(', ')}`);
  } else {
    console.log(`  ℹ️  ${site.padEnd(12)}: 路径已正确`);
  }
});

console.log('\n所有路径修复完成！');
console.log('\n请刷新浏览器 (Ctrl+Shift+R) 以查看效果。');

