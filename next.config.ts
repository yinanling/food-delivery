import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 课程演示关闭 Cache Components：登录态来自 Cookie，页面直接读取更直观。
  // 打开后，cookies() 必须放进 Suspense，否则构建会失败。
  // 用 127.0.0.1 打开时，开发服务器默认只认 localhost，页面脚本会加载失败。
  allowedDevOrigins: ["127.0.0.1"],
  // 开发指示标默认在左下角，会挡住手机底部导航。这里关掉，页面保持干净。
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
