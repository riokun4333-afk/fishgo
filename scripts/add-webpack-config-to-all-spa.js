const fs = require('fs');
const path = require('path');

const spaApps = ['fk112', 'yun187', 'jm273', 'sf312', 'zj211'];

console.log('为所有SPA应用添加webpack/vite配置脚本...\n');

spaApps.forEach(app => {
  const htmlPath = path.join(__dirname, '..', 'public', app, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${app}/index.html 不存在`);
    return;
  }
  
  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;
  
  // 检查是否已经有配置脚本
  if (html.includes('__webpack_public_path__') || html.includes('__VITE_BASE__')) {
    console.log(`ℹ️  ${app}: 已有配置脚本`);
    return;
  }
  
  // 创建配置脚本
  const configScript = `<script>window.__webpack_public_path__ = '/${app}/';window.__VITE_BASE__ = '/${app}/';window.__NUXT__ = window.__NUXT__ || {};window.__NUXT__.config = window.__NUXT__.config || {};window.__NUXT__.config.app = window.__NUXT__.config.app || {};window.__NUXT__.config.app.baseURL = '/${app}/';</script>`;
  
  // 在第一个 <script> 标签前插入配置
  html = html.replace(/<script/, `${configScript}<script`);
  
  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`✅ ${app}: 已添加配置脚本`);
  } else {
    console.log(`❌ ${app}: 添加失败`);
  }
});

console.log('\n所有SPA应用配置脚本已添加！');

