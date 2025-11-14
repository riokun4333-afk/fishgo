const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'middleway', 'index.html');

console.log('修复 middleway 图片路径...\n');

let html = fs.readFileSync(htmlPath, 'utf-8');
const originalHtml = html;

// 查找所有图片引用
const imgRefs = html.match(/.{0,100}(?:src|href)=["'][^"']*\.(?:png|jpg|jpeg|gif|svg|webp)[^"']*["'].{0,50}/gi) || [];
console.log('找到的图片引用示例:');
imgRefs.slice(0, 5).forEach((ref, i) => {
  console.log(`${i + 1}. ${ref.substring(0, 150)}`);
});

// 修复静态资源路径
// 修复 /static/ 开头的路径 -> /middleway/static/
html = html.replace(/src=(["'])\/static\//g, 'src=$1/middleway/static/');
html = html.replace(/href=(["'])\/static\//g, 'href=$1/middleway/static/');
html = html.replace(/url\(["']?\/static\//g, 'url(/middleway/static/');

// 修复相对路径 static/
html = html.replace(/src=(["'])static\//g, 'src=$1/middleway/static/');
html = html.replace(/href=(["'])static\//g, 'href=$1/middleway/static/');
html = html.replace(/url\(["']?static\//g, 'url(/middleway/static/');

// 修复其他相对路径的图片
html = html.replace(/src=(["'])(?!http|\/|data:)([^"']*\.(?:png|jpg|jpeg|gif|svg|webp))\1/gi, 'src=$1/middleway/$2$1');
html = html.replace(/href=(["'])(?!http|\/|#)([^"']*\.(?:png|jpg|jpeg|gif|svg|webp))\1/gi, 'href=$1/middleway/$2$1');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log('\n✅ middleway/index.html 图片路径已修复');
  
  // 统计修复结果
  const staticCount = (html.match(/\/middleway\/static\//g) || []).length;
  console.log(`   - /middleway/static/ 引用数: ${staticCount}`);
} else {
  console.log('\n❌ 未找到需要修复的路径');
}

