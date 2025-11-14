const fs = require('fs');
const path = require('path');

// 需要修复的API路由文件
const apiFiles = [
  'app/api/goods/[id]/route.ts',
  'app/api/goods-groups/[id]/route.ts',
  'app/api/orders/[id]/route.ts',
  'app/api/coupons/[id]/route.ts',
  'app/api/pays/[id]/route.ts',
  'app/api/daili/[id]/route.ts',
  'app/api/daili-groups/[id]/route.ts',
  'app/api/emailtpls/[id]/route.ts'
];

apiFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  ${file} 不存在，跳过`);
    return;
  }
  
  let content = fs.readFileSync(filePath, 'utf-8');
  const original = content;
  
  // 替换所有的 params 类型定义
  content = content.replace(
    /\{ params \}: \{ params: \{ id: string \} \}/g,
    '{ params }: { params: Promise<{ id: string }> }'
  );
  
  // 在每个函数开头添加 await params
  content = content.replace(
    /(export async function (GET|PUT|DELETE|PATCH)\([^)]+\) \{\s*try \{)/g,
    '$1\n    const { id } = await params'
  );
  
  // 替换所有的 params.id 为 id
  content = content.replace(/params\.id/g, 'id');
  
  // 移除重复的 await params 行
  content = content.replace(/(const \{ id \} = await params\s*\n)+/g, 'const { id } = await params\n');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`✅ ${file} 已修复`);
  } else {
    console.log(`ℹ️  ${file} 无需修复`);
  }
});

console.log('\n所有API路由已修复！');

