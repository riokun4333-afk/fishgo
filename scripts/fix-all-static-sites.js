const fs = require('fs');
const path = require('path');

// 需要修复的网站列表
const sites = [
  'tupian', 'middleway', 'pay', 'sg155', 'sim103'
];

console.log('开始修复所有静态网站的资源路径...\n');

sites.forEach(site => {
  const htmlPath = path.join(__dirname, '..', 'public', site, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${site}/index.html 不存在`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 修复相对路径 (src="file.ext" -> src="/site/file.ext")
  html = html.replace(/src=(["'])(?!http|\/|data:)([^"']+)\1/g, `src=$1/${site}/$2$1`);
  html = html.replace(/href=(["'])(?!http|\/|#)([^"']+\.(?:css|js))\1/g, `href=$1/${site}/$2$1`);
  
  // 修复 url() 中的相对路径
  html = html.replace(/url\(["']?(?!http|\/|data:)([^"')]+)["']?\)/g, `url(/${site}/$1)`);
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`✅ ${site}/index.html 路径已修复`);
  } else {
    console.log(`ℹ️  ${site}/index.html 无需修改`);
  }
});

console.log('\n所有网站路径修复完成！');

