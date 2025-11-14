const fs = require('fs');
const path = require('path');

console.log('修复 jm273 JavaScript 中的绝对路径...\n');

const jsFiles = [
  { path: 'public/jm273/static/js/index.9c0a2aa8.js', name: 'index.9c0a2aa8.js' },
  { path: 'public/jm273/static/js/vendor.3cfa7fb5.js', name: 'vendor.3cfa7fb5.js' }
];

jsFiles.forEach(file => {
  const jsPath = path.join(__dirname, '..', file.path);
  
  if (!fs.existsSync(jsPath)) {
    console.log(`⚠️  ${file.name} 不存在`);
    return;
  }
  
  let js = fs.readFileSync(jsPath, 'utf-8');
  const originalJs = js;
  
  // 替换所有形式的 "/static/" 为 "/jm273/static/"
  // 确保不会重复替换（如果已经是 /jm273/static/ 就不替换）
  js = js.replace(/(['"(])\/static\//g, '$1/jm273/static/');
  
  // 再次确保没有遗漏的
  js = js.replace(/=["']\/static\//g, '="/jm273/static/');
  js = js.replace(/:["']\/static\//g, ':"/jm273/static/');
  
  if (js !== originalJs) {
    fs.writeFileSync(jsPath, js, 'utf-8');
    const count = (js.match(/\/jm273\/static\//g) || []).length;
    console.log(`✅ ${file.name}: 已修复，共 ${count} 个 /jm273/static/ 引用`);
  } else {
    console.log(`ℹ️  ${file.name}: 无需修改`);
  }
});

console.log('\n修复完成！');

