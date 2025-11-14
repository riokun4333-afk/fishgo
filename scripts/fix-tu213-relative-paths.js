const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'tu213', 'index.html');

console.log('修复 tu213 相对路径...\n');

let html = fs.readFileSync(htmlPath, 'utf-8');
const originalHtml = html;

// 修复 src="banner.gif" -> src="/tu213/banner.gif"
html = html.replace(/src=(["'])banner\.gif\1/g, 'src=$1/tu213/banner.gif$1');

// 修复 href="index.css" -> href="/tu213/index.css"
html = html.replace(/href=(["'])index\.css\1/g, 'href=$1/tu213/index.css$1');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log('✅ tu213/index.html 相对路径已修复为绝对路径');
  
  // 验证修改
  const bannerCount = (html.match(/\/tu213\/banner\.gif/g) || []).length;
  const cssCount = (html.match(/\/tu213\/index\.css/g) || []).length;
  console.log(`   - banner.gif 绝对路径引用: ${bannerCount}`);
  console.log(`   - index.css 绝对路径引用: ${cssCount}`);
} else {
  console.log('❌ 未找到需要修改的相对路径');
}

