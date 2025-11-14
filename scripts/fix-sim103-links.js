const fs = require('fs');
const path = require('path');

const siteName = 'sim103';
const htmlFiles = ['index.html', 'category.html', 'fenlei.html', 'getall.html', 'goods.html', 'kefu.html'];

console.log(`修复 ${siteName} 的页面链接...\n`);

htmlFiles.forEach(fileName => {
  const filePath = path.join(__dirname, '..', 'public', siteName, fileName);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  ${fileName} 不存在，跳过`);
    return;
  }
  
  let html = fs.readFileSync(filePath, 'utf-8');
  const originalHtml = html;
  
  // 修复所有 href="xxx.html" 为 href="/sim103/xxx.html"
  const htmlLinks = ['index.html', 'category.html', 'fenlei.html', 'getall.html', 'goods.html', 'kefu.html', '1.html', 'help.html'];
  
  htmlLinks.forEach(link => {
    // 替换 href="xxx.html" 为 href="/sim103/xxx.html"
    const regex = new RegExp(`href=["']${link}["']`, 'gi');
    html = html.replace(regex, `href="/${siteName}/${link}"`);
  });
  
  // 修复 onclick="goodsdetail(174);" 类的函数调用（如果需要跳转到商品详情页）
  // 这个需要确认具体的跳转逻辑
  
  if (html !== originalHtml) {
    fs.writeFileSync(filePath, html, 'utf-8');
    console.log(`✅ ${fileName}: 已修复链接`);
  } else {
    console.log(`ℹ️  ${fileName}: 无需修改`);
  }
});

console.log('\nsim103 链接修复完成！');

