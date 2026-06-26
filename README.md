# DevKit

开发者的日常工具集 —— 一套**纯客户端**的在线开发者工具：JSON 格式化、YAML 校验 / 转换、正则测试、文本 Diff、JSON Path、Markdown 预览、SQL 格式化、Cron 解析、Base64 / URL / HTML / JWT 编解码、颜色转换、Hash / HMAC、UUID / ULID、密码生成、QR Code、Curl 转换、HTTP Header 解析、时间戳转换。

所有处理都在浏览器本地完成，**输入内容不会离开你的设备**。

## 设计要点

- **纯客户端 + 静态导出**：无 API 路由，`next build` 产出 `out/`，可直接挂 Vercel CDN。详见 [`docs/adr/0001`](docs/adr/0001-client-side-only-static-export.md)。
- **Tool Registry 唯一事实源**：导航 / 搜索 / 路由都由 [`lib/registry.ts`](lib/registry.ts) 生成；新增工具 = 一个组件 + 一条元数据。详见 [`docs/adr/0002`](docs/adr/0002-tool-registry-single-source-of-truth.md)。
- **设计语言**：克制专业风（Linear / Raycast 一脉），中性灰底 + 单一酸性强调色，IBM Plex Sans/Mono，暗 / 亮主题。
- **领域术语**：见 [`CONTEXT.md`](CONTEXT.md)。

## 技术栈

Next.js 15（App Router）· TypeScript · Tailwind CSS v4 · next-themes · cmdk（⌘K 命令面板）· lucide-react · yaml · cronstrue · cron-parser

## 本地开发

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 静态导出到 out/
```

## 新增一个工具

1. 在 `lib/tools/<name>.ts` 写纯转换函数。
2. 在 `components/tools/<name>.tsx` 写 UI（默认导出）。
3. 在 `lib/registry.ts` 的 `TOOLS` 加一条元数据。
4. 在 `app/tools/[slug]/page.tsx` 的 `TOOL_UI` 映射里登记 slug → 组件。

导航、搜索、命令面板会自动收录。

## 目录结构

```
app/
  layout.tsx              根布局（字体 + 主题 + 外壳）
  page.tsx                首页：工具目录
  tools/[slug]/page.tsx   工具页（generateStaticParams 静态导出）
components/
  shell/                  侧边栏、头部、命令面板、主题
  ui/                     手写基础件（按钮、面板、徽章…）
  tools/                  工具组件
lib/
  registry.ts             Tool Registry
  i18n/zh.ts              中文文案字典
  tools/                  各工具的纯转换函数
```
