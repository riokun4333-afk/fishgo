const fs = require('fs');
const path = require('path');

// SPA应用列表及其JS文件
const spaApps = [
  { name: 'fk112', jsFiles: ['static/js/vendor.f3f7ba96.js', 'static/js/index.38d78aa6.js'] },
  { name: 'yun187', jsFiles: ['assets/index-84678d18.js'] },
  { name: 'jm273', jsFiles: ['static/js/vendor.3cfa7fb5.js', 'static/js/index.9c0a2aa8.js'] },
  { name: 'sf312', jsFiles: ['static/js/vendor.226d0643.js', 'static/js/index.e6f4ded7.js'] },
  { name: 'zj211', jsFiles: ['static/js/vendor.f3f7ba96.js', 'static/js/index.38d78aa6.js'] }
];

console.log('修复所有SPA应用的JavaScript资源路径...\n');

spaApps.forEach(app => {
  console.log(`\n--- ${app.name} ---`);
  
  app.jsFiles.forEach(jsFile => {
    const jsPath = path.join(__dirname, '..', 'public', app.name, jsFile);
    
    if (!fs.existsSync(jsPath)) {
      console.log(`  ⚠️  ${jsFile} 不存在`);
      return;
    }
    
    let js = fs.readFileSync(jsPath, 'utf-8');
    const originalJs = js;
    
    // 修复各种可能的资源路径格式
    // "/static/" -> "/appname/static/"
    js = js.replace(new RegExp('(["\'])\/static\/', 'g'), `$1/${app.name}/static/`);
    // "static/" -> "/appname/static/"
    js = js.replace(new RegExp('(["\'])static\/', 'g'), `$1/${app.name}/static/`);
    // "/assets/" -> "/appname/assets/"
    js = js.replace(new RegExp('(["\'])\/assets\/', 'g'), `$1/${app.name}/assets/`);
    // "assets/" -> "/appname/assets/"
    js = js.replace(new RegExp('(["\'])assets\/', 'g'), `$1/${app.name}/assets/`);
    // "/images/" -> "/appname/images/"
    js = js.replace(new RegExp('(["\'])\/images\/', 'g'), `$1/${app.name}/images/`);
    
    if (js !== originalJs) {
      fs.writeFileSync(jsPath, js, 'utf-8');
      const staticCount = (js.match(new RegExp(`/${app.name}/static/`, 'g')) || []).length;
      const assetsCount = (js.match(new RegExp(`/${app.name}/assets/`, 'g')) || []).length;
      console.log(`  ✅ ${path.basename(jsFile)}: static=${staticCount}, assets=${assetsCount}`);
    } else {
      console.log(`  ℹ️  ${path.basename(jsFile)}: 无需修改`);
    }
  });
});

console.log('\n所有SPA应用JS路径修复完成！');

