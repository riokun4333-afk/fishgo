const fs = require('fs');
const path = require('path');

// 需要修复内部链接的网站及其子页面
const sitesWithMultiplePages = {
  'sg155': ['index.html', '1.html', 'help.html'],
  'sim103': ['index.html', 'category.html', 'fenlei.html', 'getall.html', 'goods.html', 'kefu.html']
};

console.log('修复所有网站的内部链接...\n');

Object.keys(sitesWithMultiplePages).forEach(siteName => {
  console.log(`\n处理 ${siteName}:`);
  const htmlFiles = sitesWithMultiplePages[siteName];
  
  htmlFiles.forEach(fileName => {
    const filePath = path.join(__dirname, '..', 'public', siteName, fileName);
    
    if (!fs.existsSync(filePath)) {
      console.log(`  ⚠️  ${fileName} 不存在，跳过`);
      return;
    }
    
    let html = fs.readFileSync(filePath, 'utf-8');
    const originalHtml = html;
    
    // 修复所有 href="xxx.html" 为 href="/siteName/xxx.html"
    htmlFiles.forEach(link => {
      // 替换 href="xxx.html" （不包括已经是绝对路径的）
      const regex = new RegExp(`href=["'](?!http|/)(${link})["']`, 'gi');
      html = html.replace(regex, `href="/${siteName}/$1"`);
    });
    
    // 修复 src 和其他资源路径（如果还有相对路径）
    // 替换 src="xxx.html"
    htmlFiles.forEach(link => {
      const regex = new RegExp(`src=["'](?!http|/)(${link})["']`, 'gi');
      html = html.replace(regex, `src="/${siteName}/$1"`);
    });
    
    if (html !== originalHtml) {
      fs.writeFileSync(filePath, html, 'utf-8');
      console.log(`  ✅ ${fileName}: 已修复链接`);
    } else {
      console.log(`  ℹ️  ${fileName}: 无需修改`);
    }
  });
});

console.log('\n所有网站的内部链接修复完成！');

