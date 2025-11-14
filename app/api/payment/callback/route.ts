import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

/**
 * 支付回调API - 兼容Laravel后台和Telegram机器人
 * 
 * 用途:
 * 1. Laravel后台手动确认支付
 * 2. Telegram机器人自动确认支付
 * 3. 支付网关回调
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      order_id, 
      order_sn, 
      trade_no, 
      status, 
      pay_way,
      actual_price 
    } = body

    // 验证必填字段
    if (!order_id && !order_sn) {
      return NextResponse.json(
        { error: '缺少订单标识' },
        { status: 400 }
      )
    }

    // 查询订单
    let query = supabase.from('orders').select('*')
    
    if (order_id) {
      query = query.eq('id', order_id)
    } else {
      query = query.eq('order_sn', order_sn)
    }

    const { data: order, error: orderError } = await query.single()

    if (orderError || !order) {
      return NextResponse.json(
        { error: '订单不存在' },
        { status: 404 }
      )
    }

    // 检查订单状态
    if (order.status === 2) {
      return NextResponse.json(
        { error: '订单已支付' },
        { status: 400 }
      )
    }

    // 更新订单状态
    const updateData: any = {
      status: status || 2, // 2=已支付
      callback_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    if (trade_no) {
      updateData.trade_no = trade_no
    }

    if (pay_way) {
      updateData.pay_way = pay_way
    }

    if (actual_price) {
      updateData.actual_price = actual_price
    }

    const { error: updateError } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', order.id)

    if (updateError) {
      console.error('Order update error:', updateError)
      return NextResponse.json(
        { error: '订单更新失败' },
        { status: 500 }
      )
    }

    // 如果是已支付状态,分配卡密
    if ((status || 2) === 2) {
      await assignCarmi(order.id, order.goods_id, order.buy_amount)
    }

    return NextResponse.json({
      success: true,
      order_id: order.id,
      order_sn: order.order_sn,
      message: '支付确认成功'
    })

  } catch (error) {
    console.error('Payment callback error:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}

/**
 * 分配卡密给订单
 */
async function assignCarmi(orderId: number, goodsId: number, quantity: number) {
  try {
    // 查询可用卡密
    const { data: carmis, error: carmisError } = await supabase
      .from('carmis')
      .select('*')
      .eq('goods_id', goodsId)
      .eq('status', 1) // 1=未售出
      .limit(quantity)

    if (carmisError || !carmis || carmis.length === 0) {
      console.error('No carmis available for order:', orderId)
      return false
    }

    if (carmis.length < quantity) {
      console.warn(`Not enough carmis: need ${quantity}, got ${carmis.length}`)
    }

    // 更新卡密状态
    const carmiIds = carmis.map(c => c.id)
    const { error: updateError } = await supabase
      .from('carmis')
      .update({ 
        status: 2, // 2=已售出
        order_id: orderId,
        updated_at: new Date().toISOString()
      })
      .in('id', carmiIds)

    if (updateError) {
      console.error('Carmi update error:', updateError)
      return false
    }

    // 组装卡密信息
    const carmiInfo = carmis.map(c => c.carmi_data).join('\n')

    // 更新订单的卡密信息
    await supabase
      .from('orders')
      .update({ 
        info: carmiInfo,
        updated_at: new Date().toISOString()
      })
      .eq('id', orderId)

    // TODO: 发送邮件给用户
    // await sendEmail(order.email, carmiInfo)

    return true
  } catch (error) {
    console.error('Assign carmi error:', error)
    return false
  }
}

/**
 * GET方法 - 查询订单支付状态(兼容Laravel和机器人)
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const order_id = searchParams.get('order_id')
    const order_sn = searchParams.get('order_sn')

    if (!order_id && !order_sn) {
      return NextResponse.json(
        { error: '缺少订单标识' },
        { status: 400 }
      )
    }

    // 查询订单
    let query = supabase.from('orders').select('*')
    
    if (order_id) {
      query = query.eq('id', order_id)
    } else {
      query = query.eq('order_sn', order_sn)
    }

    const { data: order, error: orderError } = await query.single()

    if (orderError || !order) {
      return NextResponse.json(
        { error: '订单不存在' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        order_sn: order.order_sn,
        status: order.status,
        actual_price: order.actual_price,
        pay_way: order.pay_way,
        trade_no: order.trade_no,
        created_at: order.created_at,
        callback_at: order.callback_at,
        info: order.info // 卡密信息(仅已支付订单返回)
      }
    })

  } catch (error) {
    console.error('Query order error:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}

