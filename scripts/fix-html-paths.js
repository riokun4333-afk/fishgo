const fs = require('fs');
const path = require('path');

// 需要修复的网站目录
const sites = [
  'yun187', 'jm273', 'sf312', 'submax', 'zj211'
];

function fixHtmlPaths(siteName) {
  const htmlPath = path.join(__dirname, '..', 'public', siteName, 'index.html');
  
  if (!fs.existsSync(htmlPath)) {
    console.log(`⚠️  ${siteName}/index.html 不存在`);
    return;
  }

  let html = fs.readFileSync(htmlPath, 'utf-8');
  const originalHtml = html;

  // 修复各种资源路径
  // 修复 src="xxx" -> src="/siteName/xxx"
  html = html.replace(/src="(?!http|\/)([\w\-\/\.]+)"/g, `src="/${siteName}/$1"`);
  
  // 修复 href="xxx" -> href="/siteName/xxx"
  html = html.replace(/href="(?!http|\/|#)([\w\-\/\.]+)"/g, `href="/${siteName}/$1"`);
  
  // 修复 url(xxx) -> url(/siteName/xxx)
  html = html.replace(/url\((?!http|\/|data:)["']?([\w\-\/\.]+)["']?\)/g, `url(/${siteName}/$1)`);

  if (html !== originalHtml) {
    fs.writeFileSync(htmlPath, html, 'utf-8');
    console.log(`✅ ${siteName}/index.html 已修复`);
  } else {
    console.log(`ℹ️  ${siteName}/index.html 无需修复`);
  }
}

console.log('🔧 开始修复 HTML 文件路径...\n');

sites.forEach(site => {
  fixHtmlPaths(site);
});

console.log('\n✨ 完成！');

