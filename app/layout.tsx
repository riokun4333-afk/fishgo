import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '企鹅软件发卡',
  description: '企鹅软件发卡系统',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}

