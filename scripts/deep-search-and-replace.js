const fs = require('fs');
const path = require('path');

console.log('深度搜索并替换 jm273 中的所有 "/static/" 路径...\n');

const jsFiles = [
  'public/jm273/static/js/index.9c0a2aa8.js',
  'public/jm273/static/js/vendor.3cfa7fb5.js'
];

jsFiles.forEach(filePath => {
  const fullPath = path.join(__dirname, '..', filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`⚠️  ${path.basename(filePath)} 不存在`);
    return;
  }
  
  let js = fs.readFileSync(fullPath, 'utf-8');
  const originalJs = js;
  
  // 显示文件信息
  console.log(`\n${path.basename(filePath)}:`);
  console.log(`  文件大小: ${(js.length / 1024).toFixed(2)} KB`);
  
  // 搜索所有包含 "static" 的字符串
  const staticMatches = js.match(/["'][^"']*static[^"']*["']/g) || [];
  console.log(`  包含 "static" 的字符串: ${staticMatches.length} 个`);
  if (staticMatches.length > 0 && staticMatches.length < 20) {
    staticMatches.forEach((m, i) => console.log(`    ${i + 1}. ${m}`));
  }
  
  // 全局替换所有形式
  let changes = 0;
  
  // "/static/img/" -> "/jm273/static/img/"
  if (js.includes('"/static/img/')) {
    js = js.replace(/["']\/static\/img\//g, '"/jm273/static/img/');
    changes++;
  }
  
  // "/static/images/" -> "/jm273/static/images/"
  if (js.includes('"/static/images/')) {
    js = js.replace(/["']\/static\/images\//g, '"/jm273/static/images/');
    changes++;
  }
  
  // '/static/' -> '/jm273/static/'
  if (js.includes("'/static/")) {
    js = js.replace(/['"]\/static\//g, '"/jm273/static/');
    changes++;
  }
  
  // 使用更激进的替换
  js = js.split('/static/').join('/jm273/static/');
  
  if (js !== originalJs) {
    fs.writeFileSync(fullPath, js, 'utf-8');
    const count = (js.match(/\/jm273\/static\//g) || []).length;
    console.log(`  ✅ 已修复，现在有 ${count} 个 /jm273/static/ 引用`);
  } else {
    console.log(`  ℹ️  无需修改`);
  }
});

console.log('\n修复完成！');

