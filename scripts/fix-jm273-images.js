const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'jm273', 'index.html');

console.log('分析 jm273/index.html...\n');

let html = fs.readFileSync(htmlPath, 'utf-8');
const originalHtml = html;

// 查找所有图片引用
const imgRefs = html.match(/.{0,100}(?:src|href)=["'][^"']*\.(?:png|jpg|jpeg|gif|svg|webp|ico)[^"']*["'].{0,50}/gi) || [];
console.log(`找到 ${imgRefs.length} 个图片引用示例:`);
imgRefs.slice(0, 10).forEach((ref, i) => {
  console.log(`${i + 1}. ${ref.substring(0, 120)}`);
});

// 查找 /static/ 路径
const staticRefs = html.match(/.{0,80}["']\/static\/.{0,80}/g) || [];
console.log(`\n找到 ${staticRefs.length} 个 /static/ 引用示例:`);
staticRefs.slice(0, 5).forEach((ref, i) => {
  console.log(`${i + 1}. ${ref}`);
});

// 执行修复
// 修复 /static/ 路径
html = html.replace(/src=(["'])\/static\//g, 'src=$1/jm273/static/');
html = html.replace(/href=(["'])\/static\//g, 'href=$1/jm273/static/');
html = html.replace(/url\(["']?\/static\//g, 'url(/jm273/static/');

// 修复相对 static/ 路径
html = html.replace(/src=(["'])static\//g, 'src=$1/jm273/static/');
html = html.replace(/href=(["'])static\//g, 'href=$1/jm273/static/');
html = html.replace(/url\(["']?static\//g, 'url(/jm273/static/');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  const count = (html.match(/\/jm273\/static\//g) || []).length;
  console.log(`\n✅ jm273/index.html 已修复 ${count} 个 /static/ 引用`);
} else {
  console.log('\n❌ 未找到需要修复的路径');
}

