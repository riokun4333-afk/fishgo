const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, '..', 'public', 'jm273', 'static', 'css', 'index.c06d2ee3.css');

console.log('修复 jm273 CSS 中的图片路径...\n');

let css = fs.readFileSync(cssPath, 'utf-8');
const originalCss = css;

// 搜索图片引用
const imgMatches = css.match(/.{0,80}(?:url\(|banner|\.gif|\.jpg|\.png).{0,80}/gi) || [];
console.log(`找到 ${imgMatches.length} 个可能的图片引用（显示前10个）:`);
imgMatches.slice(0, 10).forEach((m, i) => {
  console.log(`${i + 1}. ${m}`);
});

// 修复所有可能的路径
// url(/static/img/) -> url(/jm273/static/img/)
css = css.replace(/url\(["']?\/static\/img\//g, 'url(/jm273/static/img/');
css = css.replace(/url\(["']?\/static\/images\//g, 'url(/jm273/static/images/');
css = css.replace(/url\(["']?\/static\//g, 'url(/jm273/static/');

// url(static/img/) -> url(/jm273/static/img/)
css = css.replace(/url\(["']?static\/img\//g, 'url(/jm273/static/img/');
css = css.replace(/url\(["']?static\/images\//g, 'url(/jm273/static/images/');

// url(/img/) -> url(/jm273/img/)
css = css.replace(/url\(["']?\/img\//g, 'url(/jm273/img/');

if (css !== originalCss) {
  fs.writeFileSync(cssPath, css, 'utf-8');
  console.log('\n✅ CSS文件已修复');
} else {
  console.log('\n❌ CSS文件无需修复或未找到匹配项');
}

