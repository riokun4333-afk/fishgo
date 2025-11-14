const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, '..', 'public', 'tu213', 'index.html');

console.log('读取并修复 tu213/index.html...\n');

let html = fs.readFileSync(htmlPath, 'utf-8');

// 查找所有 banner.gif 和 index.css 的引用
const bannerRefs = html.match(/.{0,80}banner\.gif.{0,80}/g) || [];
const cssRefs = html.match(/.{0,80}index\.css.{0,80}/g) || [];

console.log('找到的 banner.gif 引用:');
bannerRefs.slice(0, 3).forEach((ref, i) => {
  console.log(`${i + 1}. ${ref.replace(/\n/g, ' ')}`);
});

console.log('\n找到的 index.css 引用:');
cssRefs.slice(0, 3).forEach((ref, i) => {
  console.log(`${i + 1}. ${ref.replace(/\n/g, ' ')}`);
});

// 执行替换
const originalHtml = html;

// 替换所有可能的 banner.gif 路径
html = html.replace(/(['"`])\/banner\.gif\1/g, '$1/tu213/banner.gif$1');
html = html.replace(/url\(\/banner\.gif\)/g, 'url(/tu213/banner.gif)');

// 替换所有可能的 index.css 路径  
html = html.replace(/(['"`])\/index\.css\1/g, '$1/tu213/index.css$1');
html = html.replace(/url\(\/index\.css\)/g, 'url(/tu213/index.css)');

if (html !== originalHtml) {
  fs.writeFileSync(htmlPath, html, 'utf-8');
  console.log('\n✅ 已修复路径!');
} else {
  console.log('\n❌ 未找到需要修复的路径');
}

