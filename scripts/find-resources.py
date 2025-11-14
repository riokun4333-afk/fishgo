import re

with open('public/tu213/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 查找 banner.gif 引用
banner_matches = re.finditer(r'.{0,100}banner\.gif.{0,100}', content)
print("=== banner.gif 引用 ===")
for i, match in enumerate(list(banner_matches)[:5]):  # 只显示前5个
    print(f"{i+1}. {match.group()}")
    
# 查找 index.css 引用
css_matches = re.finditer(r'.{0,100}index\.css.{0,100}', content)
print("\n=== index.css 引用 ===")
for i, match in enumerate(list(css_matches)[:5]):  # 只显示前5个
    print(f"{i+1}. {match.group()}")

