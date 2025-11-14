const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('搜索所有JavaScript文件中的支付相关代码...\n');

const sites = ['fk112', 'jm273', 'sf312', 'yun187', 'zj211'];

sites.forEach(site => {
  const staticPath = path.join(__dirname, '..', 'public', site, 'static');
  
  if (!fs.existsSync(staticPath)) {
    console.log(`⚠️  ${site}: 无 static 目录`);
    return;
  }
  
  console.log(`\n${site}:`);
  
  // 递归查找所有JS文件
  const findJsFiles = (dir) => {
    let jsFiles = [];
    const items = fs.readdirSync(dir);
    
    items.forEach(item => {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        jsFiles = jsFiles.concat(findJsFiles(fullPath));
      } else if (item.endsWith('.js')) {
        jsFiles.push(fullPath);
      }
    });
    
    return jsFiles;
  };
  
  const jsFiles = findJsFiles(staticPath);
  console.log(`  找到 ${jsFiles.length} 个JS文件`);
  
  jsFiles.forEach(jsFile => {
    const js = fs.readFileSync(jsFile, 'utf-8');
    
    // 搜索包含 t.me、telegram、支付、pay 等关键词的行
    const keywords = ['window.location', 'window.open', '.href=', 't.me', 'telegram'];
    const matches = [];
    
    keywords.forEach(keyword => {
      if (js.includes(keyword)) {
        // 提取包含关键词的代码片段
        const regex = new RegExp(`.{0,100}${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}.{0,100}`, 'g');
        const snippets = js.match(regex) || [];
        matches.push(...snippets);
      }
    });
    
    if (matches.length > 0) {
      console.log(`  ${path.basename(jsFile)}:`);
      console.log(`    找到 ${matches.length} 个相关代码（显示前3个）:`);
      matches.slice(0, 3).forEach((m, i) => {
        console.log(`      ${i + 1}. ${m.substring(0, 150)}`);
      });
    }
  });
});

console.log('\n搜索完成！');

