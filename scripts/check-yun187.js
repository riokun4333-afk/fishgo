const fs = require('fs');
const path = require('path');

console.log('检查 yun187 的资源...\n');

const basePath = path.join(__dirname, '..', 'public', 'yun187');

// 检查文件
const files = [
  'index.html',
  'assets/index-84678d18.js',
  'assets/index-64e7caed.css',
  'favicon.ico'
];

files.forEach(file => {
  const filePath = path.join(basePath, file);
  const exists = fs.existsSync(filePath);
  const size = exists ? fs.statSync(filePath).size : 0;
  console.log(`${exists ? '✅' : '❌'} ${file} ${exists ? `(${(size/1024).toFixed(2)} KB)` : '(不存在)'}`);
});

// 检查 JavaScript 文件内容
const jsPath = path.join(basePath, 'assets', 'index-84678d18.js');
if (fs.existsSync(jsPath)) {
  const js = fs.readFileSync(jsPath, 'utf-8');
  console.log(`\nJavaScript 文件内容检查:`);
  console.log(`  文件大小: ${(js.length / 1024).toFixed(2)} KB`);
  console.log(`  包含 "assets": ${js.includes('assets')}`);
  console.log(`  包含 "/assets": ${js.includes('/assets')}`);
  
  // 搜索资源路径
  const assetMatches = js.match(/["']\/assets\/[^"']+["']/g) || [];
  if (assetMatches.length > 0) {
    console.log(`  找到 ${assetMatches.length} 个 /assets/ 引用（显示前5个）:`);
    assetMatches.slice(0, 5).forEach((m, i) => {
      console.log(`    ${i + 1}. ${m}`);
    });
  }
}

console.log('\n检查完成！');

