import {
  Braces,
  FileCode2,
  Regex,
  CalendarClock,
  Binary,
  Link2,
  KeyRound,
  Clock,
  Fingerprint,
  Hash,
  GitCompare,
  Palette,
  CodeXml,
  Route,
  Shield,
  FileText,
  QrCode,
  Database,
  TerminalSquare,
  ListTree,
  type LucideIcon,
} from "lucide-react";

/**
 * Tool Registry —— 站点的唯一事实源（见 docs/adr/0002）。
 * 这里只放「元数据」，不引入工具组件，因此可被服务端页面、侧边栏、命令面板安全共享，
 * 且不会把各工具的实现代码打进导航/首页的包里。
 * slug → 组件 的映射在 app/tools/[slug]/page.tsx 里完成。
 */

export type ToolCategoryId = "transform" | "encode" | "security" | "network" | "time";

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
}

export interface ToolMeta {
  slug: string;
  name: string;
  tagline: string;
  category: ToolCategoryId;
  icon: LucideIcon;
  /** 搜索关键词（中英 + 别名），命令面板与搜索用 */
  keywords: string[];
}

export const CATEGORIES: ToolCategory[] = [
  { id: "transform", name: "格式化 / 校验" },
  { id: "encode", name: "编码 / 解码" },
  { id: "security", name: "安全 / 生成" },
  { id: "network", name: "网络 / 调试" },
  { id: "time", name: "时间" },
];

export const TOOLS: ToolMeta[] = [
  {
    slug: "json-format",
    name: "JSON 格式化",
    tagline: "美化、压缩与校验 JSON，精确定位语法错误",
    category: "transform",
    icon: Braces,
    keywords: ["json", "format", "格式化", "美化", "压缩", "minify", "beautify", "校验", "validate"],
  },
  {
    slug: "yaml",
    name: "YAML 校验 / 转换",
    tagline: "校验 YAML，并与 JSON 互相转换",
    category: "transform",
    icon: FileCode2,
    keywords: ["yaml", "yml", "校验", "validate", "json", "转换", "convert", "lint"],
  },
  {
    slug: "regex",
    name: "正则测试",
    tagline: "实时匹配高亮、分组捕获与常用速查",
    category: "transform",
    icon: Regex,
    keywords: ["regex", "regexp", "正则", "正则表达式", "match", "匹配", "测试", "pattern"],
  },
  {
    slug: "diff",
    name: "文本 Diff",
    tagline: "左右文本行级对比，快速定位新增与删除",
    category: "transform",
    icon: GitCompare,
    keywords: ["diff", "compare", "对比", "比较", "文本", "差异", "变更"],
  },
  {
    slug: "json-path",
    name: "JSON Path 查询",
    tagline: "用路径表达式提取 JSON 局部数据",
    category: "transform",
    icon: Route,
    keywords: ["jsonpath", "json path", "json", "路径", "查询", "提取", "extract"],
  },
  {
    slug: "markdown",
    name: "Markdown 预览",
    tagline: "实时预览 Markdown，并复制渲染后的 HTML",
    category: "transform",
    icon: FileText,
    keywords: ["markdown", "md", "预览", "preview", "html", "渲染"],
  },
  {
    slug: "sql",
    name: "SQL 格式化",
    tagline: "SQL 美化、压缩与关键字大写",
    category: "transform",
    icon: Database,
    keywords: ["sql", "format", "格式化", "美化", "压缩", "query", "数据库"],
  },
  {
    slug: "base64",
    name: "Base64 编解码",
    tagline: "文本与 Base64 互转，UTF-8 安全",
    category: "encode",
    icon: Binary,
    keywords: ["base64", "编码", "解码", "encode", "decode", "b64"],
  },
  {
    slug: "html-escape",
    name: "HTML 转义",
    tagline: "HTML 实体转义与反转义",
    category: "encode",
    icon: CodeXml,
    keywords: ["html", "escape", "unescape", "entity", "实体", "转义", "反转义"],
  },
  {
    slug: "color",
    name: "颜色转换",
    tagline: "HEX / RGB / HSL 互转，并检查对比度",
    category: "encode",
    icon: Palette,
    keywords: ["color", "颜色", "hex", "rgb", "hsl", "contrast", "对比度"],
  },
  {
    slug: "hash",
    name: "Hash / HMAC",
    tagline: "计算 MD5、SHA 系列摘要与 HMAC-SHA256",
    category: "encode",
    icon: Hash,
    keywords: ["hash", "md5", "sha", "sha256", "sha512", "hmac", "摘要", "签名"],
  },
  {
    slug: "uuid",
    name: "UUID / ULID",
    tagline: "生成 UUID v4 与按时间排序的 ULID，支持批量复制",
    category: "encode",
    icon: Fingerprint,
    keywords: ["uuid", "ulid", "id", "唯一", "标识符", "生成", "random"],
  },
  {
    slug: "password",
    name: "密码生成器",
    tagline: "生成随机密码，并估算熵值强度",
    category: "security",
    icon: Shield,
    keywords: ["password", "密码", "随机", "生成", "security", "entropy", "强度"],
  },
  {
    slug: "qr",
    name: "QR Code",
    tagline: "把 URL 或文本生成可复制的 SVG 二维码",
    category: "security",
    icon: QrCode,
    keywords: ["qr", "qrcode", "二维码", "svg", "url", "生成"],
  },
  {
    slug: "url",
    name: "URL 编解码",
    tagline: "URL 编解码，并把查询参数拆成表格",
    category: "encode",
    icon: Link2,
    keywords: ["url", "uri", "编码", "解码", "encode", "decode", "query", "参数", "querystring"],
  },
  {
    slug: "jwt",
    name: "JWT 解码",
    tagline: "解析 JWT 的 Header 与 Payload，查看声明与过期",
    category: "encode",
    icon: KeyRound,
    keywords: ["jwt", "token", "令牌", "解码", "decode", "header", "payload", "claims"],
  },
  {
    slug: "curl",
    name: "Curl 转换",
    tagline: "把 curl 命令转换为 fetch、axios 与 Python requests",
    category: "network",
    icon: TerminalSquare,
    keywords: ["curl", "fetch", "axios", "python", "requests", "转换", "http"],
  },
  {
    slug: "headers",
    name: "HTTP Header 解析",
    tagline: "解析请求 / 响应头，识别缓存、CORS 与安全头",
    category: "network",
    icon: ListTree,
    keywords: ["headers", "http", "header", "请求头", "响应头", "cors", "cache", "缓存"],
  },
  {
    slug: "cron",
    name: "Cron 表达式",
    tagline: "用中文解释 Cron，并列出接下来的执行时间",
    category: "time",
    icon: CalendarClock,
    keywords: ["cron", "crontab", "定时", "表达式", "schedule", "quartz"],
  },
  {
    slug: "timestamp",
    name: "时间戳转换",
    tagline: "Unix 时间戳与日期互转，支持秒 / 毫秒与时区",
    category: "time",
    icon: Clock,
    keywords: ["timestamp", "时间戳", "unix", "epoch", "时间", "日期", "date", "时区", "timezone"],
  },
];

export function getTool(slug: string): ToolMeta | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function toolsInCategory(id: ToolCategoryId): ToolMeta[] {
  return TOOLS.filter((t) => t.category === id);
}

/** 按 CATEGORIES 顺序分组，供侧边栏 / 首页渲染 */
export function groupedTools(): { category: ToolCategory; tools: ToolMeta[] }[] {
  return CATEGORIES.map((category) => ({
    category,
    tools: toolsInCategory(category.id),
  }));
}
