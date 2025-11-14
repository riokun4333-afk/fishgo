'use client'

import { useEffect, useState, Suspense } from 'react'
import { useParams } from 'next/navigation'
import Script from 'next/script'

interface OrderInfo {
  id: number
  order_sn: string
  goods_name: string
  goods_price: string
  buy_amount: number
  total_price: string
  actual_price: string
  email: string
  status: number
  coupon_discount_price?: string
  wholesale_discount_price?: string
  created_at: string
}

function PaymentPageContent() {
  const params = useParams()
  const order_id = params?.order_id as string
  const [order, setOrder] = useState<OrderInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!order_id) return

    // 获取订单信息
    fetch(`/api/orders/${order_id}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) {
          setError(data.error)
        } else {
          setOrder(data)
        }
        setLoading(false)
      })
      .catch(err => {
        console.error('Error fetching order:', err)
        setError('订单加载失败')
        setLoading(false)
      })
  }, [order_id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载订单信息...</p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">订单不存在</h2>
          <p className="text-gray-600 mb-4">{error || '未找到该订单'}</p>
          <a href="/" className="text-blue-500 hover:underline">返回首页</a>
        </div>
      </div>
    )
  }

  const subtotal = parseFloat(order.goods_price) * order.buy_amount
  const couponDiscount = parseFloat(order.coupon_discount_price || '0')
  const wholesaleDiscount = parseFloat(order.wholesale_discount_price || '0')

  return (
    <>
      {/* 加载核心JS库 */}
      <Script src="https://cdn.jsdelivr.net/npm/qrious/dist/qrious.min.js" strategy="beforeInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/web3@1.5.2/dist/web3.min.js" strategy="beforeInteractive" />
      <Script src="/assets/common/js/idjs.js" strategy="beforeInteractive" />
      <Script src="/assets/common/js/pay.js" strategy="lazyOnload" />

      <div className="min-h-screen bg-gray-100 py-10 px-4">
        <div className="max-w-3xl mx-auto">
          {/* 订单卡片 */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
            {/* 订单头部 */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-6 text-white">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <img src="/assets/common/images/dingdan.png" alt="订单" className="h-8" />
                请确认订单信息
              </h3>
              <div className="mt-3 bg-white/20 px-4 py-2 rounded-full inline-block text-sm">
                订单号：{order.order_sn}
              </div>
            </div>

            {/* 订单内容 */}
            <div className="p-7">
              {/* 订单详情 */}
              <div className="space-y-4 mb-6">
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <label className="text-gray-600 font-medium">商品名称</label>
                  <span className="text-gray-900 font-semibold">{order.goods_name}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <label className="text-gray-600 font-medium">购买数量</label>
                  <span className="text-gray-900 font-semibold">{order.buy_amount}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-gray-200">
                  <label className="text-gray-600 font-medium">收货邮箱</label>
                  <span className="text-gray-900 font-semibold">{order.email}</span>
                </div>
              </div>

              {/* 价格明细 */}
              <div className="bg-gray-50 rounded-xl p-5 mb-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <div className="text-gray-600">商品单价</div>
                    <div className="text-gray-900 font-medium">${order.goods_price}</div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div className="text-gray-600">购买数量</div>
                    <div className="text-gray-900 font-medium">× {order.buy_amount}</div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <div className="text-gray-600">小计</div>
                    <div className="text-gray-900 font-medium">${subtotal.toFixed(2)}</div>
                  </div>
                  
                  {couponDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <div>优惠券折扣</div>
                      <div className="font-medium">-${couponDiscount.toFixed(2)}</div>
                    </div>
                  )}
                  
                  {wholesaleDiscount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <div>批发优惠</div>
                      <div className="font-medium">-${wholesaleDiscount.toFixed(2)}</div>
                    </div>
                  )}
                  
                  <div className="pt-3 border-t-2 border-gray-300 flex justify-between">
                    <div className="text-gray-900 font-bold text-lg">实付金额</div>
                    <div className="text-indigo-600 font-bold text-2xl">${order.actual_price} USDT</div>
                  </div>
                </div>
              </div>

              {/* 支付容器 - pay.js将在这里动态生成支付界面 */}
              <div id="crypto-payment-container" className="payment-container"></div>
            </div>
          </div>

          {/* 状态说明 */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
            <p className="font-semibold mb-2">💡 支付说明:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-700">
              <li>本站仅支持 USDT-TRC20 和 USDT-ERC20 支付</li>
              <li>支付完成后,卡密将自动发送到您的邮箱</li>
              <li>请在30分钟内完成支付,否则订单将自动取消</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 钱包引导弹窗 */}
      <div id="walletModal" className="modal-overlay" style={{display: 'none'}}>
        <div className="modal-content">
          <span className="modal-close" onClick={() => {
            const modal = document.getElementById('walletModal')
            if (modal) modal.style.display = 'none'
          }}>&times;</span>
          <div className="modal-header">请在钱包中打开支付</div>
          <div className="wallet-steps">
            <ol>
              <li>复制下方地址</li>
              <li>打开您的钱包</li>
              <li>在钱包DAPP浏览器中粘贴地址</li>
            </ol>
          </div>
          <div className="url-container">
            <div id="currentUrl"></div>
          </div>
          <button className="copy-button">复制链接</button>
        </div>
      </div>

      {/* 复制成功提示 */}
      <div id="copySuccess" className="copy-success" style={{display: 'none'}}>
        复制成功
      </div>

      <style jsx global>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.7);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .modal-content {
          background: white;
          padding: 30px;
          border-radius: 16px;
          max-width: 500px;
          width: 90%;
          max-height: 80vh;
          overflow-y: auto;
        }
        .modal-close {
          float: right;
          font-size: 28px;
          cursor: pointer;
          color: #999;
        }
        .modal-header {
          font-size: 20px;
          font-weight: bold;
          margin-bottom: 20px;
          color: #333;
        }
        .wallet-steps {
          background: #f8fafc;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 15px;
        }
        .wallet-steps ol {
          margin: 0 0 0 20px;
          padding: 0;
        }
        .wallet-steps li {
          margin-bottom: 8px;
        }
        .url-container {
          background: #f1f5f9;
          padding: 12px;
          border-radius: 8px;
          word-break: break-all;
          margin-bottom: 15px;
          font-family: monospace;
          font-size: 0.9rem;
        }
        .copy-button {
          width: 100%;
          background: #4f46e5;
          color: white;
          border: none;
          padding: 12px;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
        }
        .copy-button:hover {
          background: #4338ca;
        }
        .copy-success {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: rgba(16, 185, 129, 0.95);
          color: white;
          padding: 15px 30px;
          border-radius: 12px;
          z-index: 1002;
          font-weight: 600;
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }
      `}</style>

      {/* 初始化支付UI */}
      <Script id="init-payment" strategy="lazyOnload">
        {`
          if (typeof initPaymentUI === 'function') {
            initPaymentUI('crypto-payment-container', {
              orderId: '${order.id}',
              orderSn: '${order.order_sn}',
              amount: '${order.actual_price}',
              goodsName: '${order.goods_name}',
            });
          }
        `}
      </Script>
    </>
  )
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    }>
      <PaymentPageContent />
    </Suspense>
  )
}

