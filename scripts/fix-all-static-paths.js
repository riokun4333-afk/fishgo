const fs = require('fs');
const path = require('path');

// 所有需要检查的网站
const sites = [
  'fk112', 'tu213', 'tupian', 'yun187', 'middleway', 
  'pay', 'submax', 'jm273', 'sf312', 'sg155', 'sim103', 'zj211'
];

console.log('开始修复所有网站的 /static/ 路径...\n');

sites.forEach(site => {
  const htmlPath = path.join(__dirname, '..', 'public', site, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${site}/index.html 不存在，跳过`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 修复 /static/ 路径 -> /site/static/
  html = html.replace(/src=(["'])\/static\//g, `src=$1/${site}/static/`);
  html = html.replace(/href=(["'])\/static\//g, `href=$1/${site}/static/`);
  html = html.replace(/url\(["']?\/static\//g, `url(/${site}/static/`);
  
  // 修复相对 static/ 路径 -> /site/static/
  html = html.replace(/src=(["'])static\//g, `src=$1/${site}/static/`);
  html = html.replace(/href=(["'])static\//g, `href=$1/${site}/static/`);
  html = html.replace(/url\(["']?static\//g, `url(/${site}/static/`);
  
  // 修复 /assets/ 路径 -> /site/assets/
  html = html.replace(/src=(["'])\/assets\//g, `src=$1/${site}/assets/`);
  html = html.replace(/href=(["'])\/assets\//g, `href=$1/${site}/assets/`);
  html = html.replace(/url\(["']?\/assets\//g, `url(/${site}/assets/`);
  
  // 修复相对 assets/ 路径 -> /site/assets/
  html = html.replace(/src=(["'])assets\//g, `src=$1/${site}/assets/`);
  html = html.replace(/href=(["'])assets\//g, `href=$1/${site}/assets/`);
  html = html.replace(/url\(["']?assets\//g, `url(/${site}/assets/`);
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    const staticCount = (html.match(new RegExp(`/${site}/static/`, 'g')) || []).length;
    const assetsCount = (html.match(new RegExp(`/${site}/assets/`, 'g')) || []).length;
    console.log(`✅ ${site.padEnd(12)} - static: ${staticCount}, assets: ${assetsCount}`);
  } else {
    console.log(`ℹ️  ${site.padEnd(12)} - 无需修改`);
  }
});

console.log('\n所有网站路径修复完成！');

