import {
  Braces,
  FileCode2,
  Regex,
  CalendarClock,
  Binary,
  Link2,
  KeyRound,
  Clock,
  type LucideIcon,
} from "lucide-react";

/**
 * Tool Registry —— 站点的唯一事实源（见 docs/adr/0002）。
 * 这里只放「元数据」，不引入工具组件，因此可被服务端页面、侧边栏、命令面板安全共享，
 * 且不会把各工具的实现代码打进导航/首页的包里。
 * slug → 组件 的映射在 app/tools/[slug]/page.tsx 里完成。
 */

export type ToolCategoryId = "transform" | "encode" | "time";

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
    slug: "base64",
    name: "Base64 编解码",
    tagline: "文本与 Base64 互转，UTF-8 安全",
    category: "encode",
    icon: Binary,
    keywords: ["base64", "编码", "解码", "encode", "decode", "b64"],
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
