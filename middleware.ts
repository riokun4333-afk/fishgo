import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 定义所有静态站点的路径
  const staticSites = [
    'tu213',
    'tupian',
    'yun187',
    'middleway',
    'pay',
    'submax',
    'fk112',
    'jm273',
    'sf312',
    'sg155',
    'sim103',
    'zj211'
  ]

  // 检查是否是静态站点的根路径 (例如 /tu213)
  for (const site of staticSites) {
    if (pathname === `/${site}`) {
      // 重定向到 index.html
      return NextResponse.rewrite(new URL(`/${site}/index.html`, request.url))
    }
  }

  // 对于其他请求,继续正常处理
  return NextResponse.next()
}

// 配置 middleware 应用的路径
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}

