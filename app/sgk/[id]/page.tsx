'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import Script from 'next/script';

const productData: Record<string, any> = {
  '1': { name: '查询个人开房记录', img: '酒店.png', price: 20.00, category: '其它查询', desc: '社工库-查询开房记录需要提供身份证号,只能查询最近3年内的酒店入住记录,一般30分钟出结果。', placeholder: '输入需查询的身份证号', count: 47387 },
  '2': { name: '移动联通电信机主实名信息查询', img: '手机.png', price: 8.00, category: '通讯相关', desc: '社工库-目前只支持中国大陆手机号必须移动联通电信三网的手机号,不支持广电手机号,因为数据库后还没的打通,需要一些时间才可以查询。', placeholder: '输入需查询的手机号', count: 38562 },
  '3': { name: '查询个人名下手机号码', img: '手机2.png', price: 5.00, category: '通讯相关', desc: '需要提供被查询人的身份证号,目前支持电信、移动、联通、广电的电话号码，已经注销的手机号不会显示在查询结果中。', placeholder: '输入需查询的身份证号', count: 42156 },
  '4': { name: '查询手机号码通话记录', img: '手机.png', price: 8.00, category: '通讯相关', desc: '目前查询通话记录只能查询最近3个月的记录，只支持移动、联通、电信手机号，暂不支持广电手机号', placeholder: '输入需查询的手机号', count: 35847 },
  '5': { name: '快手号反查手机号码机主信息', img: '手机2.png', price: 5.00, category: '通讯相关', desc: '即知道快手号，查出此号的身份证正面信息。包括姓名，身份证号，身份证地址。', placeholder: '输入需查询的快手号', count: 28934 },
  '8': { name: '个人户籍查询', img: '户籍.png', price: 5.00, category: '身份相关', desc: '需要条件：身份证号码 个人户籍，即身份证信息。查询结果是身份证正面信息，包括头像，姓名，民族，户籍地址。', placeholder: '输入需查询的身份证号', count: 51243 },
};

export default async function SgkDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = productData[id] || productData['1'];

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
          .list img {
            width: 1200px;
          }
          #scrolling-list {
            width: 100%; 
            height: 180px;
            padding: 5px;
            overflow: hidden;
            position: relative;
          }
          #scrolling-list ul {
            padding: 0;
            margin: 0;
            list-style-type: none;
            display: flex;
            flex-wrap: wrap;
            animation: scroll 12s linear infinite;
          }
          #scrolling-list ul li {
            width: 100%;
            display: flex;
            justify-content: space-between;
            padding: 10px 3px;
            border-bottom: 1px solid #e4e4e4;
          }
          #scrolling-list .email {
            width: 33.33%;
          }
          #scrolling-list .datetime {
            width: 33.33%;
          }
          #scrolling-list .usdt {
            width: 33.33%;
          }
          @media (max-width: 768px) {
            #scrolling-list .email {
              width: 65%;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            #scrolling-list .datetime {
              display: none;
            }
            #scrolling-list .usdt {
              width: 35%;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
          @keyframes scroll {
            0% {
              transform: translateY(0%);
            }
            100% {
              transform: translateY(-50%); 
            }
          }
          .amount1 {
            width: 800px;
            max-width: 100%;
          }
          .custom-file-upload {
            display: inline-block;
            padding: 15px 30px;
            cursor: pointer;
            background: #007bff;
            color: #fff;
            border-radius: 5px;
            text-align: center;
            height: 48px;
          }
          .custom-file-upload:hover {
            background: #0056b3;
          }
          .custom-file-upload label {
            float: left;
            font-weight: ;
            font-size: 14px;
          }
        ` }} />
      
      <div className="nav_home">
            <div className="container head_box">
              <hgroup className="logo-site head_left">
                <p className="site-title">
                  <Link href="/sgk">
                    <img src="/sgk/static/picture/logo.png" title="2025社工库数据在线查询网站" className="logo-img img" />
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

          {/* 位置 */}
          <div className="page_path contain_box">
            <span className="icon-home"></span>
            当前位置：
            <Link href="/sgk">首页</Link> &gt;
            <a href={`index${id === '1' ? '1' : ''}.html`}>{product.category}</a> &gt;
            <a className="cur" href="">{product.name}</a>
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

          {/* 主要内容 */}
          <div className="mt_5">
            {/* 头部 */}
            <div className="head_index contain_box shadows">
              <span className="head_left float-left float_none">
                <img className="floatLeft" src={`/sgk/static/picture/${product.img}`} />
                <div className="floatLeft h5_right">
                  <h1 className="font_weight">{product.name}</h1>
                </div>
              </span>
              <span className="head_right float-left float_none">
                <div className="list-group mt_15">
                  <div className="amount1">
                    <div style={{ paddingBottom: '10px', width: '100%', display: 'flex' }}>
                      <input 
                        type="text" 
                        style={{ color: '#666', flex: 1 }} 
                        className="keys" 
                        name="identity" 
                        placeholder={product.placeholder} 
                        maxLength={18}
                      />
                      <input 
                        type="email" 
                        style={{ color: '#666', flex: 1, marginLeft: '10px' }} 
                        className="keys" 
                        name="email" 
                        placeholder="接收查询结果的邮箱" 
                        maxLength={30}
                      />
                    </div>
                    <div style={{ paddingBottom: '10px', width: '100%' }}>
                      <input 
                        type="text" 
                        style={{ color: '#666' }} 
                        className="keys" 
                        name="notes" 
                        placeholder="请填写备注,非必填" 
                        maxLength={30}
                      />
                    </div>
                  </div>
                </div>
                <input type="hidden" name="condition" value="1" />
                <p className="text-gray mt_30">
                  <span className="font_14">
                    <b className="text-danger font_18 ng-scope">价格：$ {product.price.toFixed(2)}</b>
                  </span>
                </p>
                <button type="submit" id="submit" className="btn add_btns btn-primary mt_15 float-left">
                  立即查询
                </button>
                <p style={{ textAlign: 'right', marginRight: '10px', right: 0, marginTop: '35px' }}>
                  累积 <b style={{ color: '#ff3333 !important' }}>{product.count}</b> 人完成查询
                </p>
              </span>
            </div>

            {/* 介绍 */}
            <div className="mt_5 contain_box detail_new shadows">
              <h3 className="font-weight-bold h3">产品介绍</h3>
              <hr />
              <h4>
                <p>{product.desc}</p>
              </h4>
            </div>

            {/* 最近查询记录 */}
            <div className="mt_5 contain_box detail_new shadows">
              <h3 className="font-weight-bold h3">最近查询记录</h3>
              <hr />
              <div id="scrolling-list">
                <ul></ul>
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

        {/* 加载JavaScript文件 */}
        <Script src="/sgk/yz.js" strategy="afterInteractive" />
        <Script src="/sgk/main.js" strategy="afterInteractive" />
    </>
  );
}

