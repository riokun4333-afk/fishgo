const fs = require('fs');
const path = require('path');

console.log('搜索并修复 jm273 JavaScript 中的路径...\n');

const jsFiles = [
  'public/jm273/static/js/index.9c0a2aa8.js',
  'public/jm273/static/js/vendor.3cfa7fb5.js'
];

jsFiles.forEach(jsFile => {
  const jsPath = path.join(__dirname, '..', jsFile);
  
  if (!fs.existsSync(jsPath)) {
    console.log(`⚠️  ${jsFile} 不存在`);
    return;
  }
  
  let js = fs.readFileSync(jsPath, 'utf-8');
  const originalJs = js;
  
  // 搜索包含 static 或 img 的片段
  const matches = js.match(/.{0,100}(?:static|img|banner).{0,100}/gi) || [];
  console.log(`\n${path.basename(jsFile)} - 找到 ${matches.length} 个相关引用（显示前10个）:`);
  matches.slice(0, 10).forEach((m, i) => {
    console.log(`${i + 1}. ${m.substring(0, 150)}`);
  });
  
  // 修复各种可能的路径格式
  // "/static/img/" -> "/jm273/static/img/"
  js = js.replace(/["']\/static\/img\//g, '"/jm273/static/img/');
  js = js.replace(/["']\/static\/images\//g, '"/jm273/static/images/');
  js = js.replace(/["']\/static\//g, '"/jm273/static/');
  
  // "static/img/" -> "/jm273/static/img/"
  js = js.replace(/["']static\/img\//g, '"/jm273/static/img/');
  js = js.replace(/["']static\/images\//g, '"/jm273/static/images/');
  
  if (js !== originalJs) {
    fs.writeFileSync(jsPath, js, 'utf-8');
    console.log(`\n✅ ${path.basename(jsFile)} 已修复`);
  } else {
    console.log(`\n❌ ${path.basename(jsFile)} 无需修复或未找到匹配项`);
  }
});

