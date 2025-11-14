-- 发卡系统数据库迁移
-- From: Laravel + MySQL
-- To: Supabase + PostgreSQL

-- ============================================
-- 1. 管理员表（复用eth-master结构）
-- ============================================

CREATE TABLE nh_admin (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  nickname VARCHAR(100),
  avatar VARCHAR(255),
  email VARCHAR(100),
  phone VARCHAR(20),
  status SMALLINT DEFAULT 1,
  role_id BIGINT,
  last_login_time TIMESTAMPTZ,
  last_login_ip VARCHAR(50),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 默认管理员 (admin/admin123)
INSERT INTO nh_admin (username, password, nickname, status) 
VALUES ('admin', 'admin123', '超级管理员', 1);

-- ============================================
-- 2. 商品分类表
-- ============================================

CREATE TABLE goods_group (
  id BIGSERIAL PRIMARY KEY,
  gp_name VARCHAR(255) NOT NULL,
  is_open SMALLINT DEFAULT 1,
  ord INT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================
-- 3. 商品表
-- ============================================

CREATE TABLE goods (
  id BIGSERIAL PRIMARY KEY,
  gd_name VARCHAR(255) NOT NULL,
  gd_description TEXT,
  gd_input_sn TEXT,
  gd_input_type INT DEFAULT 1,
  gd_keywords VARCHAR(255),
  gd_ord INT DEFAULT 1,
  gd_is_open SMALLINT DEFAULT 1,
  actual_price DECIMAL(10,2) NOT NULL,
  retail_price DECIMAL(10,2),
  wholesale_price DECIMAL(10,2),
  wholesale_discount_type SMALLINT DEFAULT 1,
  in_stock INT DEFAULT 0,
  type INT NOT NULL DEFAULT 1,
  buy_limit_num INT,
  api_status SMALLINT DEFAULT 0,
  api_url VARCHAR(255),
  visit_count INT DEFAULT 0,
  sales_count INT DEFAULT 0,
  picture VARCHAR(255),
  group_id BIGINT REFERENCES goods_group(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_goods_group_id ON goods(group_id);
CREATE INDEX idx_goods_is_open ON goods(gd_is_open);
CREATE INDEX idx_goods_ord ON goods(gd_ord);

-- ============================================
-- 4. 卡密表
-- ============================================

CREATE TABLE carmis (
  id BIGSERIAL PRIMARY KEY,
  goods_id BIGINT NOT NULL REFERENCES goods(id) ON DELETE CASCADE,
  carmi VARCHAR(255) NOT NULL,
  status SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_carmis_goods_id ON carmis(goods_id);
CREATE INDEX idx_carmis_status ON carmis(status);

-- ============================================
-- 5. 订单表
-- ============================================

CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  order_sn VARCHAR(255) UNIQUE NOT NULL,
  goods_id BIGINT REFERENCES goods(id),
  goods_name VARCHAR(255),
  goods_price DECIMAL(10,2),
  buy_amount INT NOT NULL,
  total_price DECIMAL(10,2) NOT NULL,
  actual_price DECIMAL(10,2) NOT NULL,
  search_pwd VARCHAR(255),
  email VARCHAR(255),
  info TEXT,
  coupon_id BIGINT,
  pay_id BIGINT,
  pay_way VARCHAR(50),
  trade_no VARCHAR(255),
  status SMALLINT DEFAULT 1,
  daili_id BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_orders_order_sn ON orders(order_sn);
CREATE INDEX idx_orders_email ON orders(email);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_goods_id ON orders(goods_id);

-- ============================================
-- 6. 优惠券表
-- ============================================

CREATE TABLE coupons (
  id BIGSERIAL PRIMARY KEY,
  type SMALLINT NOT NULL DEFAULT 1,
  coupon VARCHAR(255) UNIQUE NOT NULL,
  amount DECIMAL(10,2),
  discount DECIMAL(5,2),
  use_type SMALLINT DEFAULT 1,
  use_count INT DEFAULT 0,
  max_count INT DEFAULT 1,
  is_open SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_coupons_coupon ON coupons(coupon);
CREATE INDEX idx_coupons_is_open ON coupons(is_open);

-- ============================================
-- 7. 优惠券-商品关联表
-- ============================================

CREATE TABLE coupons_goods (
  id BIGSERIAL PRIMARY KEY,
  coupon_id BIGINT NOT NULL REFERENCES coupons(id) ON DELETE CASCADE,
  goods_id BIGINT NOT NULL REFERENCES goods(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_coupons_goods_coupon_id ON coupons_goods(coupon_id);
CREATE INDEX idx_coupons_goods_goods_id ON coupons_goods(goods_id);

-- ============================================
-- 8. 支付配置表
-- ============================================

CREATE TABLE pays (
  id BIGSERIAL PRIMARY KEY,
  pay_name VARCHAR(255) NOT NULL,
  pay_check TEXT,
  pay_way VARCHAR(255) NOT NULL,
  merchant_id VARCHAR(255),
  merchant_key TEXT,
  merchant_pem TEXT,
  pay_client SMALLINT DEFAULT 1,
  is_open SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================
-- 9. 邮件模板表
-- ============================================

CREATE TABLE emailtpls (
  id BIGSERIAL PRIMARY KEY,
  tpl_name VARCHAR(255) NOT NULL,
  tpl_content TEXT NOT NULL,
  is_open SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- 默认邮件模板
INSERT INTO emailtpls (tpl_name, tpl_content, is_open) VALUES 
('订单通知', '您的订单 {order_sn} 已完成支付，卡密信息：{carmis}', 1);

-- ============================================
-- 10. 系统设置表
-- ============================================

CREATE TABLE system_settings (
  id BIGSERIAL PRIMARY KEY,
  key VARCHAR(255) UNIQUE NOT NULL,
  value TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 默认配置
INSERT INTO system_settings (key, value) VALUES
('site_name', '发卡系统'),
('site_logo', ''),
('site_keywords', ''),
('site_description', ''),
('contact_email', ''),
('telegram_customer_service_link', ''),
('telegram_customer_service_name', '客服');

-- ============================================
-- 11. 代理系统 - 渔夫表
-- ============================================

CREATE TABLE daili (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  nickname VARCHAR(255),
  phone VARCHAR(20),
  email VARCHAR(100),
  group_id BIGINT,
  balance DECIMAL(10,2) DEFAULT 0,
  total_income DECIMAL(10,2) DEFAULT 0,
  status SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================
-- 12. 代理系统 - 总代表
-- ============================================

CREATE TABLE daili_group (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  discount_rate DECIMAL(5,2) DEFAULT 100,
  status SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  deleted_at TIMESTAMPTZ
);

-- ============================================
-- 13. 代理系统 - 鱼苗表
-- ============================================

CREATE TABLE fish (
  id BIGSERIAL PRIMARY KEY,
  daili_id BIGINT REFERENCES daili(id) ON DELETE CASCADE,
  order_id BIGINT REFERENCES orders(id) ON DELETE CASCADE,
  commission DECIMAL(10,2) NOT NULL,
  status SMALLINT DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_fish_daili_id ON fish(daili_id);
CREATE INDEX idx_fish_order_id ON fish(order_id);

-- ============================================
-- 14. 代理系统 - 鱼苗浏览记录
-- ============================================

CREATE TABLE fish_browse (
  id BIGSERIAL PRIMARY KEY,
  daili_id BIGINT REFERENCES daili(id) ON DELETE CASCADE,
  goods_id BIGINT REFERENCES goods(id) ON DELETE CASCADE,
  visit_count INT DEFAULT 1,
  last_visit_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_fish_browse_daili_id ON fish_browse(daili_id);
CREATE INDEX idx_fish_browse_goods_id ON fish_browse(goods_id);

-- ============================================
-- 15. 配置选项表
-- ============================================

CREATE TABLE options (
  id BIGSERIAL PRIMARY KEY,
  key VARCHAR(255) UNIQUE NOT NULL,
  value TEXT,
  description VARCHAR(500),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Row Level Security (RLS) 策略
-- ============================================

-- 商品表：公开商品可被所有人查看
ALTER TABLE goods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public goods are viewable"
  ON goods FOR SELECT
  USING (gd_is_open = 1 AND deleted_at IS NULL);

CREATE POLICY "Admins can do everything with goods"
  ON goods FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM nh_admin 
      WHERE id = auth.uid()::bigint
    )
  );

-- 商品分类：公开分类可被所有人查看
ALTER TABLE goods_group ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public goods groups are viewable"
  ON goods_group FOR SELECT
  USING (is_open = 1 AND deleted_at IS NULL);

CREATE POLICY "Admins can do everything with goods groups"
  ON goods_group FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM nh_admin 
      WHERE id = auth.uid()::bigint
    )
  );

-- 订单表：用户可查看（需在API层验证）
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view orders"
  ON orders FOR SELECT
  USING (true);

CREATE POLICY "Admins can do everything with orders"
  ON orders FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM nh_admin 
      WHERE id = auth.uid()::bigint
    )
  );

-- 卡密表：仅管理员可操作
ALTER TABLE carmis ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can do everything with carmis"
  ON carmis FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM nh_admin 
      WHERE id = auth.uid()::bigint
    )
  );

-- 优惠券表：管理员全部权限
ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can do everything with coupons"
  ON coupons FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM nh_admin 
      WHERE id = auth.uid()::bigint
    )
  );

-- 系统设置：管理员全部权限
ALTER TABLE system_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can do everything with system settings"
  ON system_settings FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM nh_admin 
      WHERE id = auth.uid()::bigint
    )
  );

-- ============================================
-- 函数：自动更新updated_at
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 为所有表添加自动更新触发器
CREATE TRIGGER update_nh_admin_updated_at BEFORE UPDATE ON nh_admin FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goods_group_updated_at BEFORE UPDATE ON goods_group FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_goods_updated_at BEFORE UPDATE ON goods FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_carmis_updated_at BEFORE UPDATE ON carmis FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_coupons_updated_at BEFORE UPDATE ON coupons FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_pays_updated_at BEFORE UPDATE ON pays FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_emailtpls_updated_at BEFORE UPDATE ON emailtpls FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_system_settings_updated_at BEFORE UPDATE ON system_settings FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_daili_updated_at BEFORE UPDATE ON daili FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_daili_group_updated_at BEFORE UPDATE ON daili_group FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fish_updated_at BEFORE UPDATE ON fish FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_fish_browse_updated_at BEFORE UPDATE ON fish_browse FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_options_updated_at BEFORE UPDATE ON options FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 完成
-- ============================================

COMMENT ON DATABASE postgres IS '发卡系统数据库 - Supabase';

