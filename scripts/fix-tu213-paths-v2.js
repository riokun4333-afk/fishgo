const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'tu213', 'index.html');

console.log('修复 tu213 路径 v2...');

let html = fs.readFileSync(htmlPath, 'utf-8');
const originalHtml = html;

// 修复 href="/banner.gif" -> href="/tu213/banner.gif"
html = html.replace(/href=(["'])\/banner\.gif\1/g, 'href=$1/tu213/banner.gif$1');

// 修复 src="/banner.gif" -> src="/tu213/banner.gif"
html = html.replace(/src=(["'])\/banner\.gif\1/g, 'src=$1/tu213/banner.gif$1');

// 修复 href="/index.css" -> href="/tu213/index.css"
html = html.replace(/href=(["'])\/index\.css\1/g, 'href=$1/tu213/index.css$1');

// 修复所有 src="/" 开头但不是 src="/tu213/" 或 src="http 的路径
html = html.replace(/src=(["'])\/(?!tu213\/|http)/g, 'src=$1/tu213/');

// 修复所有 href="/" 开头但不是 href="/tu213/" 或 href="http 或 href="#" 的路径
html = html.replace(/href=(["'])\/(?!tu213\/|http|#)/g, 'href=$1/tu213/');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log('✅ tu213/index.html 路径已修复');
  
  // 显示修改统计
  const bannerMatches = (html.match(/\/tu213\/banner\.gif/g) || []).length;
  const cssMatches = (html.match(/\/tu213\/index\.css/g) || []).length;
  console.log(`   - banner.gif 引用: ${bannerMatches}`);
  console.log(`   - index.css 引用: ${cssMatches}`);
} else {
  console.log('ℹ️  tu213/index.html 无需修改');
}

