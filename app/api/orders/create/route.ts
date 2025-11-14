import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { goods_id, quantity, email } = body

    // 验证必填字段
    if (!goods_id || !quantity || !email) {
      return NextResponse.json(
        { error: '缺少必填字段' },
        { status: 400 }
      )
    }

    // 获取商品信息
    const { data: goods, error: goodsError } = await supabase
      .from('goods')
      .select('*')
      .eq('id', goods_id)
      .single()

    if (goodsError || !goods) {
      return NextResponse.json(
        { error: '商品不存在' },
        { status: 404 }
      )
    }

    // 检查库存
    if (goods.in_stock < quantity) {
      return NextResponse.json(
        { error: '库存不足' },
        { status: 400 }
      )
    }

    // 生成订单号
    const orderSn = 'ORD' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase()

    // 计算价格
    const totalPrice = parseFloat(goods.actual_price) * quantity
    
    // 创建订单
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_sn: orderSn,
        goods_id: goods_id,
        goods_name: goods.gd_name,
        goods_price: goods.actual_price,
        buy_amount: quantity,
        total_price: totalPrice,
        actual_price: totalPrice,
        email: email,
        status: 1, // 1=待支付
        pay_way: 'usdt',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      })
      .select()
      .single()

    if (orderError) {
      console.error('Order creation error:', orderError)
      return NextResponse.json(
        { error: '订单创建失败: ' + orderError.message },
        { status: 500 }
      )
    }

    // 扣减库存
    const { error: updateError } = await supabase
      .from('goods')
      .update({ 
        in_stock: goods.in_stock - quantity,
        sales_count: (goods.sales_count || 0) + quantity
      })
      .eq('id', goods_id)

    if (updateError) {
      console.error('Stock update error:', updateError)
    }

    // 返回订单信息和支付页面URL
    return NextResponse.json({
      success: true,
      order: order,
      payment_url: `/payment/${order.id}`,
      message: '订单创建成功,请前往支付页面完成支付'
    }, { status: 201 })

  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}

