const fs = require('fs');
const path = require('path');
const glob = require('glob');

const sgkDir = path.join(__dirname, '..', 'public', 'sgk');

console.log('修复所有 /sgk/*.html 文件的资源路径...\n');

// 获取所有HTML文件
const htmlFiles = fs.readdirSync(sgkDir).filter(file => file.endsWith('.html'));

console.log(`找到 ${htmlFiles.length} 个HTML文件\n`);

let fixedCount = 0;

htmlFiles.forEach(fileName => {
  const filePath = path.join(sgkDir, fileName);
  
  let html = fs.readFileSync(filePath, 'utf-8');
  const originalHtml = html;
  
  // 修复 CSS 路径
  html = html.replace(/href="static\//g, 'href="/sgk/static/');
  
  // 修复 favicon
  html = html.replace(/href="favicon\.ico"/g, 'href="/sgk/favicon.ico"');
  
  // 修复 src 路径
  html = html.replace(/src="static\//g, 'src="/sgk/static/');
  
  // 修复 JavaScript 文件路径
  html = html.replace(/src="main\.js"/g, 'src="/sgk/main.js"');
  html = html.replace(/src="yz\.js"/g, 'src="/sgk/yz.js"');
  
  // 修复 href 到首页
  html = html.replace(/href="index\.html"/g, 'href="/sgk"');
  
  // 修复分类页面链接
  html = html.replace(/href="index1\.html"/g, 'href="/sgk?category=其它查询"');
  html = html.replace(/href="index2\.html"/g, 'href="/sgk?category=定位地址"');
  html = html.replace(/href="index3\.html"/g, 'href="/sgk?category=财产相关"');
  html = html.replace(/href="index4\.html"/g, 'href="/sgk?category=身份相关"');
  html = html.replace(/href="index5\.html"/g, 'href="/sgk?category=通讯相关"');
  
  // 修复详情页链接 (例如: href="1.html" -> href="/sgk/1")
  html = html.replace(/href="(\d+)\.html"/g, 'href="/sgk/$1"');
  html = html.replace(/href='(\d+)\.html'/g, "href='/sgk/$1'");
  
  // 修复 help.html 链接
  html = html.replace(/href="help\.html"/g, 'href="/sgk/help.html"');
  
  if (html !== originalHtml) {
    fs.writeFileSync(filePath, html, 'utf-8');
    fixedCount++;
    console.log(`✅ ${fileName}`);
  } else {
    console.log(`ℹ️  ${fileName} - 无需修改`);
  }
});

console.log(`\n修复完成！共修复 ${fixedCount}/${htmlFiles.length} 个文件`);

