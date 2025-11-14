const fs = require('fs');
const path = require('path');

const spaApps = ['fk112', 'yun187', 'jm273', 'sf312', 'zj211'];

console.log('为所有SPA应用创建 static/img/ 目录...\n');

spaApps.forEach(app => {
  const staticPath = path.join(__dirname, '..', 'public', app, 'static');
  const imagesPath = path.join(staticPath, 'images');
  const imgPath = path.join(staticPath, 'img');
  
  // 检查是否有 static/images/ 目录
  if (!fs.existsSync(imagesPath)) {
    console.log(`ℹ️  ${app}: 无 static/images/ 目录`);
    return;
  }
  
  // 创建 static/img/ 目录
  if (!fs.existsSync(imgPath)) {
    fs.mkdirSync(imgPath, { recursive: true });
  }
  
  // 复制所有文件
  const files = fs.readdirSync(imagesPath);
  let copiedCount = 0;
  
  files.forEach(file => {
    const srcFile = path.join(imagesPath, file);
    const destFile = path.join(imgPath, file);
    
    if (fs.statSync(srcFile).isFile()) {
      fs.copyFileSync(srcFile, destFile);
      copiedCount++;
    }
  });
  
  console.log(`✅ ${app}: 已复制 ${copiedCount} 个文件到 static/img/`);
});

console.log('\n所有SPA应用的 img 目录创建完成！');

