import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 纯客户端 + 静态导出（见 docs/adr/0001）：构建产物落在 out/，可直接挂 Vercel CDN。
  output: "export",
  images: { unoptimized: true },
  // 静态托管下，每个路由导出为 <route>/index.html，避免刷新 404。
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
