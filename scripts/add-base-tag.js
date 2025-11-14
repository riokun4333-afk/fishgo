const fs = require('fs');
const path = require('path');

// 需要添加 base 标签的 SPA 应用
const spaApps = ['fk112', 'yun187', 'jm273', 'sf312', 'zj211'];

console.log('为SPA应用添加 <base> 标签...\n');

spaApps.forEach(app => {
  const htmlPath = path.join(__dirname, '..', 'public', app, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${app}/index.html 不存在`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 检查是否已经有 base 标签
  if (html.includes('<base')) {
    console.log(`ℹ️  ${app}: 已有 base 标签`);
    return;
  }
  
  // 在 <head> 后立即添加 <base href="/appname/">
  html = html.replace(/<head>/i, `<head><base href="/${app}/">`);
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`✅ ${app}: 已添加 <base href="/${app}/">`);
  } else {
    console.log(`❌ ${app}: 添加失败`);
  }
});

console.log('\n所有SPA应用base标签已添加！');

