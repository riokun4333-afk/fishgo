import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // 部署时忽略类型错误
    ignoreBuildErrors: true,
  },
  eslint: {
    // 部署时忽略ESLint错误
    ignoreDuringBuilds: true,
  },
  // 静态站点的路由现在由 middleware.ts 处理
};

export default nextConfig;

