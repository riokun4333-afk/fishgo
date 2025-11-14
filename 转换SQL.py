import re

print('正在转换 dujiaoka.sql 为 PostgreSQL 格式...')

# 读取原始SQL文件
with open('参考/数据库文件/dujiaoka.sql', 'r', encoding='utf-8', errors='ignore') as f:
    content = f.read()

# 1. 移除MySQL特有的注释
content = re.sub(r'/\*!.*?\*/;', '', content, flags=re.DOTALL)

# 2. 移除 LOCK/UNLOCK TABLES
content = re.sub(r'LOCK TABLES[^;]+;', '', content)
content = re.sub(r'UNLOCK TABLES;', '', content)

# 3. 移除 DROP TABLE
content = re.sub(r'DROP TABLE IF EXISTS[^;]+;', '', content)

# 4. 移除 CREATE TABLE 语句块(保留INSERT)
content = re.sub(r'CREATE TABLE[^;]+?\([^)]+\)[^;]*;', '', content, flags=re.DOTALL)

# 5. 替换反引号为双引号(PostgreSQL使用双引号)
content = content.replace('`', '"')

# 6. 清理空行
lines = [line for line in content.split('\n') if line.strip()]
content = '\n'.join(lines)

# 保存转换后的文件
with open('dujiaoka_postgresql.sql', 'w', encoding='utf-8') as f:
    f.write('-- PostgreSQL 格式的数据导入文件\n')
    f.write('-- 从 dujiaoka.sql 转换而来\n')
    f.write('-- 使用方法: 复制内容到 Supabase SQL 编辑器执行\n\n')
    f.write(content)

print('转换完成!')
print('输出文件: dujiaoka_postgresql.sql')
print(f'文件大小: {len(content):,} 字符')
print(f'行数: {len(lines)} 行')
print('\n下一步:')
print('1. 打开文件: dujiaoka_postgresql.sql')
print('2. 复制全部内容 (Ctrl+A, Ctrl+C)')
print('3. 打开 https://supabase.com/dashboard/project/bxeubvjivqbbbhzngycf/sql/new')
print('4. 粘贴并点击 Run')
