'use client';

import Link from 'next/link';
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

const products = [
  { id: 1, name: '查询个人开房记录', img: '酒店.png', price: 20.00, category: '其它查询', desc: '社工库-查询开房记录需要提供身份证号,只能查询最近3年内的酒店入住记录,一般30分钟出结果。' },
  { id: 2, name: '移动联通电信机主实名信息查询', img: '手机.png', price: 8.00, category: '通讯相关', desc: '社工库-目前只支持中国大陆手机号必须移动联通电信三网的手机号,不支持广电手机号,因为数据库后还没的打通,需要一些时间才可以查询。' },
  { id: 3, name: '查询个人名下手机号码', img: '手机2.png', price: 5.00, category: '通讯相关', desc: '需要提供被查询人的身份证号,目前支持电信、移动、联通、广电的电话号码，已经注销的手机号不会显示在查询结果中。' },
  { id: 4, name: '查询手机号码通话记录', img: '手机.png', price: 8.00, category: '通讯相关', desc: '目前查询通话记录只能查询最近3个月的记录，只支持移动、联通、电信手机号，暂不支持广电手机号' },
  { id: 5, name: '快手号反查手机号码机主信息', img: '手机2.png', price: 5.00, category: '通讯相关', desc: '即知道快手号，查出此号的身份证正面信息。包括姓名，身份证号，身份证地址。' },
  { id: 8, name: '个人户籍查询', img: '户籍.png', price: 5.00, category: '身份相关', desc: '需要条件：身份证号码 个人户籍，即身份证信息。查询结果是身份证正面信息，包括头像，姓名，民族，户籍地址。' },
  { id: 9, name: '个人的全页户籍查询包括家人', img: '户籍.png', price: 8.00, category: '身份相关', desc: '需要条件：身份证号码 户口本全户页，专业名词叫"户口本索引页"，一般简称"全户"。要查全户，需要你提供其中一个家庭成员的身份证号。样板如图所示，出其中之一。社工库-' },
  { id: 10, name: '查询个人婚姻记录婚姻情况', img: '婚姻.png', price: 12.50, category: '身份相关', desc: '查询婚姻记录，需要提供身份证号。 目前判断一个人是否已婚或者离婚，以及配偶的信息（姓名和身份证号），查询婚姻记录是最直接的方法。社工库-' },
  { id: 11, name: '公司股东信息查询', img: '股东.png', price: 15.00, category: '财产相关', desc: '也可以出股东的信息，只要占股，哪怕是1%，也可以出其身份证资料。' },
  { id: 12, name: '在逃犯罪人员查询', img: '逃犯.png', price: 30.00, category: '其它查询', desc: '查询在逃/犯罪记录，需要提供身份证号。' },
  { id: 13, name: '个人学历信息查询学籍查询', img: '学历.png', price: 12.00, category: '身份相关', desc: '学籍查询，提供身份证号码，可查现就读于哪所大学。' },
  { id: 14, name: '通过手机定位查询具体位置', img: '定位.png', price: 12.00, category: '定位地址', desc: '手机定位，原理是利用手机号码停留在基站的信息查询其定位。需要你提供手机号码。按次收费。' },
  { id: 15, name: '快递收货地址等信息查询', img: '快递.png', price: 10.00, category: '定位地址', desc: '多地址默认出2个快递的最新地址：圆通、邮政。查询时间1-2天，需要提供电话号码。' },
  { id: 16, name: '查询个人人际关系大关联信息', img: '身份.png', price: 5.00, category: '身份相关', desc: '想要查询大关联，需要提供他的身份证号。' },
  { id: 17, name: '查个人工作单位+社保余额', img: '社保.png', price: 10.00, category: '财产相关', desc: '查工作单位，需要身份证号。默认出工作单位的途径是出社保详单。' },
  { id: 18, name: '模糊找人-通过大概信息找到精准信息', img: '找人.png', price: 8.00, category: '其它查询', desc: '模糊找人，即只知道不确定信息，根据已有的信息查找人。' },
  { id: 19, name: '个人外卖收货地址查询', img: '外卖.png', price: 10.00, category: '定位地址', desc: '查询美团外卖和饿了吗地址，需要提供手机号。查询前，请确认此手机号是其常用手机号。内容包括收货地址，下单时间，支付方式。' },
  { id: 20, name: '车辆行驶轨迹查询', img: '汽车.png', price: 30.00, category: '定位地址', desc: '要查询车辆轨迹，需要提供的信息是车牌号。目前的车辆轨迹默认出市区版本。' },
  { id: 21, name: '个人宽带安装的地址查询', img: '宽带.png', price: 5.00, category: '定位地址', desc: '想要查宽带地址，需要提供对方身份证号或者手机号码。' },
  { id: 22, name: '个人飞机、动车查询行程记录', img: '出行.png', price: 15.00, category: '定位地址', desc: '查询境内的飞机、火车记录，不包含境内飞境外的航班，如果要查国际航班记录，请看下一个项目——出入境记录。' },
  { id: 23, name: '个人出入境信息查询', img: '出入境.png', price: 18.50, category: '定位地址', desc: '想要查出入境记录，可以查这个，提供身份证号码或者护照号，两者信息互为转换。' },
  { id: 24, name: '人物轨迹查询具体用什么交通工具去什么地方', img: '轨迹.png', price: 20.00, category: '定位地址', desc: '要查人物轨迹，需要提供身份证号。' },
  { id: 25, name: '个人护照查询', img: '护照.png', price: 12.50, category: '身份相关', desc: '根据个人护照号查身份证号码，关联户籍其他亲属信息' },
  { id: 26, name: '查询某个人名下所有房产', img: '房产.png', price: 20.00, category: '财产相关', desc: '默认是有房都全出。签发单位是不动产登记中心。名下房业务比较特殊，查空不收费，查到后收费。' },
  { id: 27, name: '查询某个人名下所有车辆信息', img: '汽车.png', price: 8.50, category: '财产相关', desc: '通过车主身份信息查询名下所有车辆信息，提供车主身份证号，可以查其名下车牌和车辆大概情况。' },
  { id: 28, name: '车辆档案查询详情', img: '出行.png', price: 8.50, category: '财产相关', desc: '查车档，需要提供这三者之一：车主身份证号，车牌号，车档编号。' },
  { id: 29, name: '通过身份证查询对方银行卡数量+余额', img: '银行卡.png', price: 7.00, category: '财产相关', desc: '案例中有的银行都可以出卡里的余额，除此之外，对公账户也可以出余额' },
  { id: 30, name: '某个银行卡卡号流水详情查询', img: '银行卡.png', price: 7.00, category: '财产相关', desc: '查银行流水，需要提供银行卡号。可查询具体详情' },
  { id: 31, name: '查询微信聊天记录具体内容查小三利器-纯文字版', img: '微信.png', price: 10.00, category: '通讯相关', desc: '微信聊天记录，可语音转文字，只要在线，直接秒出' },
  { id: 32, name: '未知司法冻结原因查询详情具体情况', img: '银行卡.png', price: 15.00, category: '财产相关', desc: '我们提供专业的司法冻结查询业务，帮助客户快速准确地获取司法冻结信息，并提供详细的查询报告，确保客户的合法权益得到保障。' },
  { id: 33, name: '通过微信号查询对应的手机号', img: '微信.png', price: 8.00, category: '通讯相关', desc: '通过微信号反查微信绑定的手机号，带历史绑定的手机号，有几个出几个。' },
  { id: 34, name: '人民银行征信查询无需个人授权', img: '征信.png', price: 8.00, category: '财产相关', desc: '人民银行详细版征信记录' },
  { id: 35, name: '抖音号反查好友手机号信息或手机号反查抖音号', img: '抖音.png', price: 7.50, category: '通讯相关', desc: '抖音反查，需提供好友抖音号或者手机号' },
  { id: 36, name: '微信转账红包流水记录查询', img: '微信.png', price: 13.50, category: '财产相关', desc: '提供微信号进行查询该账号的流水' },
  { id: 37, name: '微信好友提取', img: '微信.png', price: 10.50, category: '通讯相关', desc: '微信好友提取，需提供对方微信号' },
  { id: 38, name: '人行详细版征信查询', img: '征信.png', price: 8.00, category: '财产相关', desc: '提供姓名身份证号即可查询人行详版征信' },
  { id: 39, name: '微信聊天记录查询-带头像和昵称还有对方微信号', img: '微信.png', price: 20.50, category: '通讯相关', desc: '提供微信号进行查询该号的聊天记录，带头像和昵称还有对方微信号' },
  { id: 40, name: '通过一张照片人脸识别找人', img: '人脸.png', price: 10.00, category: '其它查询', desc: '提供一张照片，即可查询相似度最高的人的信息' },
  { id: 41, name: '美团饿了么记录查询', img: '外卖.png', price: 8.00, category: '定位地址', desc: '美团饿了么记录查询，包括下单地址和订单信息' },
  { id: 42, name: '微信号反查实名信息+手机号+绑定银行卡', img: '微信.png', price: 10.00, category: '通讯相关', desc: '微信号反查实名信息+手机号+绑定银行卡' },
  { id: 43, name: '京东购物记录查询', img: '京东.png', price: 5.00, category: '定位地址', desc: '京东购物记录查询，你想要的信息都有' },
  { id: 44, name: '支付宝收款码反查实名信息', img: '二维码.png', price: 8.00, category: '通讯相关', desc: '支付宝收款码反查对方身份信息' },
  { id: 45, name: '社工库-微信反查QQ、手机', img: '微信.png', price: 5.00, category: '通讯相关', desc: '社工库-通过知道微信号反查QQ号、手机号，带历史绑定的手机号，有几个出几个。' },
  { id: 46, name: '查询医院病例', img: '医院.png', price: 15.80, category: '其它查询', desc: '查询医院病例，查询女友有没有做过人流或得过什么性病' },
  { id: 47, name: '查询支付宝账号流水', img: '支付宝.png', price: 18.00, category: '财产相关', desc: '查询支付宝流水，通过支付宝号或者相应的手机号查询流水' },
  { id: 48, name: '社工库-查询微信收款码实名信息', img: '微信.png', price: 10.00, category: '通讯相关', desc: '社工库-查询微信收款码，通过微信收款码反查相应的实名信息' },
  { id: 49, name: '手机短信内容查询', img: '短信.png', price: 99.85, category: '通讯相关', desc: '通过一个手机号码，即可查询对应的发送人信息，接收时间，短信内容，接收人' },
  { id: 50, name: '淘宝购物记录查询', img: '淘宝.png', price: 5.00, category: '定位地址', desc: '轻松查询购物历史，包括购买的商品详细信息、交易时间，详细地址' },
  { id: 55, name: 'QQ好友提取', img: 'qq2.png', price: 8.00, category: '通讯相关', desc: 'QQ好友提取，需提供要查目标的QQ号或者手机号' },
];

function SgkContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get('category');
  
  const filteredProducts = category 
    ? products.filter(p => p.category === category)
    : products;
  
  useEffect(() => {
    // 返回顶部按钮
    const goTopBtn = document.querySelector('.go_top');
    if (goTopBtn) {
      goTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }, []);

  return (
    <>
      <link href="/sgk/static/css/style3.css" type="text/css" rel="stylesheet" />
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 576px) {
          .ads {
            padding-top: 5rem;
          }
        }
        .notice_list ul {
          padding: 0;
          margin: 0;
          list-style: none;
          animation: scroll-up 10s infinite;
          animation-timing-function: steps(1, end);
        }
        .notice_list li {
          height: 30px;
        }
        .top_notice ul li a {
          color: #ff3333;
        }
        @keyframes scroll-up {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-30px);
          }
        }
      ` }} />
      
      <div className="nav_home">
          <div className="container head_box">
            <hgroup className="logo-site head_left">
              <p className="site-title">
                <Link href="/sgk">
                  <img src="/sgk/static/picture/logo.png" title="挖数据提供安全、稳定的数据服务" className="logo-img img" />
                </Link>
              </p>
            </hgroup>
            <div className="home_phone float-left h5_none">
              <div className="float-left">
                <p className="font-weight-bold">本站查询数据</p>
                <p className="text_red font-weight-bold">不可公开传播</p>
              </div>
            </div>
            <div className="nav_list">
              <span style={{ clear: 'both' }}></span>
              <span className="login_btn float-right">
                <Link className="btn btn-primary text-white" href="/sgk/help.html" target="_blank">常见问题</Link>
              </span>
              <div style={{ clear: 'both' }}></div>
            </div>
          </div>
        </div>

        {/* 通知 */}
        <div className="h5_none top_notice">
          <span className="icon-cast">【公告】：</span>
          <div className="notice_list">
            <ul>
              <li><a>查询数据需要挖掘并不能实时获取到数据,一般会在30分钟内将数据发到你的邮箱！</a></li>
              <li><a>重金寻求律师事务所、法务公司、催收公司、公安、刑侦、反诈、银行、运营商、快递等源头公司内部人员匿名合作！</a></li>
            </ul>
          </div>
          <div style={{ clear: 'both' }}></div>
        </div>

        {/* 主要内容 */}
        <div className="contain_box api_store">
          <div className="api_stores">
            {/* 分类 */}
            <div className="api_order">
              <div className="api_title mb_15 font_15">
                <ul>
                  <li className="hand"><Link href="/sgk" className="cur">全部</Link></li>
                  <li className="hand"><Link href="/sgk?category=其它查询">其它查询</Link></li>
                  <li className="hand"><Link href="/sgk?category=定位地址">定位地址</Link></li>
                  <li className="hand"><Link href="/sgk?category=财产相关">财产相关</Link></li>
                  <li className="hand"><Link href="/sgk?category=身份相关">身份相关</Link></li>
                  <li className="hand"><Link href="/sgk?category=通讯相关">通讯相关</Link></li>
                  <div style={{ clear: 'both' }}></div>
                </ul>
              </div>
              <div className="head-type float-right h5_none">
                <form action="index.html" method="get">
                  <div className="search form-group float-left">
                    <input type="search" name="key" className="form-control" placeholder="请输入查询名称" />
                  </div>
                  <input type="submit" className="btn btn-primary float-left searchs ml_15" value="搜索" />
                </form>
              </div>
              <div style={{ clear: 'both' }}></div>
            </div>

            <div className="api_tool">
              <ul className="member_m20">
                {filteredProducts.map((product) => (
                  <li key={product.id} className="shadows rote animated swing">
                    <img className="tool_img hand" src={`/sgk/static/picture/${product.img}`} title={product.name} style={{ width: '50px' }} />
                    <div style={{ float: 'right', width: '80%' }}>
                      <Link href={`/sgk/${product.id}`} className="font-weight-bold ellipsis1" title={product.name} target="_blank">
                        {product.name}
                      </Link>
                      <p className="text-left text_dark font_12" style={{ clear: 'both' }}>
                        <a className="ellipsis2" href={`/sgk/${product.id}`} title={product.name}>{product.desc}</a>
                      </p>
                      <p>
                        <span className="text-warning type font-weight-bold">$ {product.price.toFixed(2)}</span>
                      </p>
                    </div>
                  </li>
                ))}
                <div style={{ clear: 'both' }} className="link"></div>
              </ul>
            </div>
          </div>
        </div>

        {/* 底部 */}
        <div className="footer">
          <div className="contain_box" style={{ background: 'none' }}>
            <div className="footer_list">
              <div style={{ clear: 'both' }}></div>
              <div className="copyright">
                <a href="">社工库</a>@版权所有: © 2018-2025
              </div>
            </div>
          </div>
        </div>

        {/* 右侧导航 */}
        <div className="menu-right">
          <div className="menu_list">
            <div className="menu_bg h5_none"></div>
            <ul className="menu-right-btns">
              <li className="go_top">
                <span className="icon icon-up" title="返回顶部"></span>
              </li>
            </ul>
          </div>
        </div>
    </>
  );
}

export default function SgkHomePage() {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <SgkContent />
    </Suspense>
  );
}

