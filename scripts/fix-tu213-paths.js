const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'tu213', 'index.html');

console.log('修复 tu213 路径...');

let html = fs.readFileSync(htmlPath, 'utf-8');
const originalHtml = html;

// 修复 /banner.gif -> /tu213/banner.gif
html = html.replace(/(?<!")\/banner\.gif/g, '/tu213/banner.gif');

// 修复 /index.css -> /tu213/index.css
html = html.replace(/(?<!")\/index\.css/g, '/tu213/index.css');

// 修复其他可能的根路径资源
html = html.replace(/src="\/(?!tu213\/|http)/g, 'src="/tu213/');
html = html.replace(/href="\/(?!tu213\/|http|#)/g, 'href="/tu213/');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log('✅ tu213/index.html 路径已修复');
} else {
  console.log('ℹ️  tu213/index.html 无需修改');
}

