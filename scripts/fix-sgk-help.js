const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'sgk', 'help.html');

console.log('修复 /sgk/help.html 的资源路径...\n');

if (!fs.existsSync(htmlPath)) {
  console.log('⚠️  help.html 不存在');
  process.exit(1);
}

let html = fs.readFileSync(htmlPath, 'utf-8');
const originalHtml = html;

// 修复 CSS 路径
html = html.replace(/href="static\//g, 'href="/sgk/static/');

// 修复 favicon
html = html.replace(/href="favicon\.ico"/g, 'href="/sgk/favicon.ico"');

// 修复 src 路径
html = html.replace(/src="static\//g, 'src="/sgk/static/');

// 修复 href="/sgk" 为正确的链接
html = html.replace(/href="\/sgk"/g, 'href="/sgk"');

// 修复其他相对路径的 href
html = html.replace(/href="index\.html"/g, 'href="/sgk"');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log('✅ help.html 资源路径已修复');
} else {
  console.log('ℹ️  help.html 无需修改');
}

