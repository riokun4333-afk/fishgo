const fs = require('fs');
const path = require('path');

console.log('确保所有SPA应用的图片在所有可能的路径都存在...\n');

const spaApps = ['fk112', 'yun187', 'jm273', 'sf312', 'zj211'];

spaApps.forEach(app => {
  const staticPath = path.join(__dirname, '..', 'public', app, 'static');
  
  if (!fs.existsSync(staticPath)) {
    console.log(`ℹ️  ${app}: 无 static 目录`);
    return;
  }
  
  // 需要确保存在的路径
  const requiredPaths = [
    path.join(staticPath, 'img'),
    path.join(staticPath, 'images')
  ];
  
  // 找到源图片目录
  let sourceDir = null;
  if (fs.existsSync(path.join(staticPath, 'images'))) {
    sourceDir = path.join(staticPath, 'images');
  } else if (fs.existsSync(path.join(staticPath, 'img'))) {
    sourceDir = path.join(staticPath, 'img');
  }
  
  if (!sourceDir) {
    console.log(`ℹ️  ${app}: 无图片目录`);
    return;
  }
  
  // 复制到所有需要的路径
  requiredPaths.forEach(targetPath => {
    if (!fs.existsSync(targetPath)) {
      fs.mkdirSync(targetPath, { recursive: true });
    }
    
    // 复制所有图片文件
    const files = fs.readdirSync(sourceDir);
    let copied = 0;
    
    files.forEach(file => {
      const srcFile = path.join(sourceDir, file);
      const destFile = path.join(targetPath, file);
      
      if (fs.statSync(srcFile).isFile() && !fs.existsSync(destFile)) {
        fs.copyFileSync(srcFile, destFile);
        copied++;
      }
    });
    
    if (copied > 0) {
      console.log(`  ✅ 复制 ${copied} 个文件到 ${path.relative(path.join(__dirname, '..', 'public'), targetPath)}`);
    }
  });
  
  console.log(`✅ ${app}: 图片路径已确保`);
});

console.log('\n所有SPA应用的图片路径已确保！');

