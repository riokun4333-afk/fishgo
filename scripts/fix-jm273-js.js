const fs = require('fs');
const path = require('path');

const jsPath = path.join(__dirname, '..', 'public', 'jm273', 'static', 'js', 'index.9c0a2aa8.js');

console.log('修复 jm273 JavaScript 中的资源路径...\n');

let js = fs.readFileSync(jsPath, 'utf-8');
const originalJs = js;

// 查找资源引用示例
const imgMatches = js.match(/.{0,50}(?:static|images).{0,50}/g) || [];
console.log(`找到 ${imgMatches.length} 个资源引用，显示前5个:`);
imgMatches.slice(0, 5).forEach((match, i) => {
  console.log(`${i + 1}. ${match}`);
});

// 修复 /static/ 路径为 /jm273/static/
js = js.replace(/["']\/static\//g, '"/jm273/static/');
js = js.replace(/["']static\//g, '"/jm273/static/');

// 修复其他可能的根路径图片
js = js.replace(/["']\/images\//g, '"/jm273/images/');

if (js !== originalJs) {
  fs.writeFileSync(jsPath, js, 'utf-8');
  const count = (js.match(/\/jm273\/static\//g) || []).length;
  console.log(`\n✅ 已修复 ${count} 个路径引用`);
} else {
  console.log('\n❌ 未找到需要修复的路径');
}

