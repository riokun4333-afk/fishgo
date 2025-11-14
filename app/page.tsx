'use client'

import { useState, useEffect } from 'react'

interface GoodsGroup {
  id: number
  gp_name: string
  is_open: number
}

interface Goods {
  id: number
  gd_name: string
  gd_description: string
  actual_price: string
  in_stock: number
  group_id: number
  gd_is_open: number
}

export default function Home() {
  const [categories, setCategories] = useState<GoodsGroup[]>([])
  const [goods, setGoods] = useState<Goods[]>([])
  const [filteredGoods, setFilteredGoods] = useState<Goods[]>([])
  
  const [productCategory, setProductCategory] = useState("")
  const [productName, setProductName] = useState("")
  const [selectedProduct, setSelectedProduct] = useState<Goods | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [email, setEmail] = useState("")

  // 加载商品分类
  useEffect(() => {
    fetch('/api/goods-groups')
      .then(res => res.json())
      .then(data => {
        const openCategories = data.filter((cat: GoodsGroup) => cat.is_open === 1)
        setCategories(openCategories)
      })
      .catch(err => console.error('Failed to load categories:', err))
  }, [])

  // 加载商品
  useEffect(() => {
    fetch('/api/goods')
      .then(res => res.json())
      .then(data => {
        const openGoods = data.filter((g: Goods) => g.gd_is_open === 1)
        setGoods(openGoods)
        setFilteredGoods(openGoods)
      })
      .catch(err => console.error('Failed to load goods:', err))
  }, [])

  // 当分类改变时过滤商品
  useEffect(() => {
    if (productCategory) {
      const filtered = goods.filter(g => g.group_id === parseInt(productCategory))
      setFilteredGoods(filtered)
      setProductName("")
      setSelectedProduct(null)
    } else {
      setFilteredGoods(goods)
      setProductName("")
      setSelectedProduct(null)
    }
  }, [productCategory, goods])

  // 当商品改变时更新选中的商品
  useEffect(() => {
    if (productName) {
      const product = goods.find(g => g.id === parseInt(productName))
      setSelectedProduct(product || null)
    } else {
      setSelectedProduct(null)
    }
  }, [productName, goods])

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => Math.max(1, prev + delta))
  }

  const totalPrice = selectedProduct 
    ? (parseFloat(selectedProduct.actual_price) * quantity).toFixed(2)
    : '0.00'

  const handleSubmit = async () => {
    if (!productCategory || !productName || !email) {
      alert('请填写所有必填项')
      return
    }
    if (!selectedProduct) {
      alert('请选择商品')
      return
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert('请输入有效的邮箱地址')
      return
    }

    try {
      const response = await fetch('/api/orders/create', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          goods_id: selectedProduct.id,
          quantity: quantity,
          email: email
        })
      })

      const result = await response.json()

          if (response.ok && result.success) {
            // 跳转到支付页面
            window.location.href = result.payment_url
          } else {
            alert('订单创建失败: ' + (result.error || '未知错误'))
          }
    } catch (error) {
      console.error('Order submission error:', error)
      alert('订单提交失败,请稍后重试')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* 顶部横幅 */}
        <div className="bg-white rounded-xl shadow-[0_8px_16px_rgba(0,0,0,0.15),0_4px_6px_rgba(0,0,0,0.1)] overflow-hidden">
          <img
            src="https://fk112.cc/static/img/be7fa42546e73d642a19b19a8dcb6fa4.gif"
            alt="企鹅软件"
            className="w-full h-auto"
          />
        </div>

        {/* 客户信息卡片 */}
        <div className="bg-white rounded-xl shadow-[0_8px_16px_rgba(0,0,0,0.15),0_4px_6px_rgba(0,0,0,0.1)] overflow-hidden p-4 relative">
          <div className="absolute left-0 top-4 h-12 w-1 bg-blue-500"></div>
          <div className="bg-blue-500 px-4 py-3 rounded">
            <h2 className="text-white text-center">商户信息</h2>
          </div>
          <div className="p-6 space-y-4 relative">
            <div className="flex items-start gap-3">
              <span className="text-blue-500 whitespace-nowrap bg-blue-50 px-3 py-1 rounded">
                客户名称
              </span>
              <span className="text-gray-700">
                企鹅软件发卡
              </span>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-500 whitespace-nowrap bg-blue-50 px-3 py-1 rounded">
                telegram客服
              </span>
              <a
                href="#"
                className="text-blue-500 underline"
              ></a>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-500 whitespace-nowrap bg-blue-50 px-3 py-1 rounded">
                公告
              </span>
              <span className="text-gray-700">
                由于收款通道风控,本店只支持USDT打款。
              </span>
            </div>
          </div>
        </div>

        {/* 选择商品卡片 */}
        <div className="bg-white rounded-xl shadow-[0_8px_16px_rgba(0,0,0,0.15),0_4px_6px_rgba(0,0,0,0.1)] overflow-hidden p-4 relative">
          <div
            className="absolute left-0 top-4 h-12 w-1"
            style={{ backgroundColor: "#67c23a" }}
          ></div>
          <div
            className="px-4 py-3 rounded"
            style={{ backgroundColor: "#67c23a" }}
          >
            <h2 className="text-white text-center">选择商品</h2>
          </div>
          <div className="p-6 space-y-5">
            {/* 商品分类 */}
            <div className="flex items-center gap-4 relative">
              <div
                className="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1"
                style={{ backgroundColor: "#67c23a" }}
              ></div>
              <label className="text-gray-700 whitespace-nowrap w-20">
                * 商品分类
              </label>
              <div className="flex-1 relative">
                <select
                  value={productCategory}
                  onChange={(e) => setProductCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none pr-8"
                >
                  <option value="">点击搜索分类</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.gp_name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* 商品名称 */}
            <div className="flex items-center gap-4 relative">
              <div
                className="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1"
                style={{ backgroundColor: "#67c23a" }}
              ></div>
              <label className="text-gray-700 whitespace-nowrap w-20">
                * 商品名称
              </label>
              <div className="flex-1 relative">
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 appearance-none pr-8"
                  disabled={!productCategory}
                >
                  <option value="">点击搜索项目</option>
                  {filteredGoods.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.gd_name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* 商品单价 */}
            <div className="flex items-center gap-4 relative">
              <div
                className="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1"
                style={{ backgroundColor: "#67c23a" }}
              ></div>
              <label className="text-gray-700 whitespace-nowrap w-20">
                商品单价
              </label>
              <div className="flex-1 flex items-center gap-2">
                <button
                  disabled
                  className="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
                >
                  −
                </button>
                <input
                  type="text"
                  value={selectedProduct ? selectedProduct.actual_price : '0'}
                  readOnly
                  className="w-20 px-3 py-2 border border-gray-300 rounded text-center bg-gray-50 text-gray-500"
                />
                <button
                  disabled
                  className="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>

            {/* 商品库存 */}
            <div className="flex items-center gap-4 relative">
              <div
                className="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1"
                style={{ backgroundColor: "#67c23a" }}
              ></div>
              <label className="text-gray-700 whitespace-nowrap w-20">
                商品库存
              </label>
              <div className="flex-1 flex items-center gap-2">
                <button
                  disabled
                  className="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
                >
                  −
                </button>
                <input
                  type="text"
                  value={selectedProduct ? selectedProduct.in_stock : '0'}
                  readOnly
                  className="w-20 px-3 py-2 border border-gray-300 rounded text-center bg-gray-50 text-gray-500"
                />
                <button
                  disabled
                  className="w-8 h-8 border border-gray-300 rounded bg-gray-50 flex items-center justify-center text-gray-400 cursor-not-allowed"
                >
                  +
                </button>
              </div>
            </div>

            {/* 购买数量 */}
            <div className="flex items-center gap-4 relative">
              <div
                className="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1"
                style={{ backgroundColor: "#67c23a" }}
              ></div>
              <label className="text-gray-700 whitespace-nowrap w-20">
                * 购买数量
              </label>
              <div className="flex-1 flex items-center gap-2">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="w-8 h-8 border border-gray-300 rounded bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600"
                >
                  −
                </button>
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(parseInt(e.target.value) || 1)
                  }
                  className="w-20 px-3 py-2 border border-gray-300 rounded text-center bg-white text-black"
                />
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="w-8 h-8 border border-gray-300 rounded bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600"
                >
                  +
                </button>
              </div>
            </div>

            {/* 邮箱 */}
            <div className="flex items-center gap-4 relative">
              <div
                className="absolute -left-10 top-1/2 -translate-y-1/2 h-8 w-1"
                style={{ backgroundColor: "#67c23a" }}
              ></div>
              <label className="text-gray-700 whitespace-nowrap w-20">
                * 邮箱
              </label>
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="下单后系统自动发送卡密到此邮箱"
                  className="w-full px-3 py-2 border border-gray-300 rounded bg-white text-gray-700 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* 合计金额 */}
            <div className="bg-orange-50 border border-orange-200 rounded px-4 py-3 flex items-center justify-between">
              <span className="text-orange-600">
                合计金额 {totalPrice} USDT
              </span>
              <button
                className="text-orange-400 hover:text-orange-600"
                onClick={() => {
                  setProductCategory("")
                  setProductName("")
                  setQuantity(1)
                  setEmail("")
                  setSelectedProduct(null)
                }}
              >
                ×
              </button>
            </div>

            {/* 立即下单按钮 */}
            <button
              onClick={handleSubmit}
              className="w-full text-white py-3 rounded text-center hover:opacity-90"
              style={{ backgroundColor: "#67c23a" }}
            >
              立即下单
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
