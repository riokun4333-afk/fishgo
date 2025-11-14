const fs = require('fs');
const path = require('path');

// 所有需要检查的网站
const sites = [
  'fk112', 'tu213', 'tupian', 'yun187', 'middleway', 
  'pay', 'submax', 'jm273', 'sf312', 'sg155', 'sim103', 'zj211'
];

console.log('修复所有网站的 /static/img/ 路径...\n');

sites.forEach(site => {
  const htmlPath = path.join(__dirname, '..', 'public', site, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${site}/index.html 不存在，跳过`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 修复 /static/img/ 路径 -> /site/static/img/
  html = html.replace(/src=(["'])\/static\/img\//g, `src=$1/${site}/static/img/`);
  html = html.replace(/href=(["'])\/static\/img\//g, `href=$1/${site}/static/img/`);
  html = html.replace(/url\(["']?\/static\/img\//g, `url(/${site}/static/img/`);
  
  // 修复相对 static/img/ 路径 -> /site/static/img/
  html = html.replace(/src=(["'])static\/img\//g, `src=$1/${site}/static/img/`);
  html = html.replace(/href=(["'])static\/img\//g, `href=$1/${site}/static/img/`);
  html = html.replace(/url\(["']?static\/img\//g, `url(/${site}/static/img/`);
  
  // 修复 /img/ 路径 -> /site/img/
  html = html.replace(/src=(["'])\/img\//g, `src=$1/${site}/img/`);
  html = html.replace(/href=(["'])\/img\//g, `href=$1/${site}/img/`);
  html = html.replace(/url\(["']?\/img\//g, `url(/${site}/img/`);
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    const imgCount = (html.match(new RegExp(`/${site}/static/img/`, 'g')) || []).length;
    const img2Count = (html.match(new RegExp(`/${site}/img/`, 'g')) || []).length;
    console.log(`✅ ${site.padEnd(12)} - /static/img/: ${imgCount}, /img/: ${img2Count}`);
  } else {
    console.log(`ℹ️  ${site.padEnd(12)} - 无需修改`);
  }
});

console.log('\n所有网站的 /static/img/ 路径修复完成！');

