/**
 * 集中文案字典（中文优先，i18n-ready）。
 * 以后加英文只需新增一份同结构的 en.ts，并在取词处切换。
 */
export const zh = {
  app: {
    name: "DevKit",
    tagline: "开发者的日常工具集",
    description: "一套纯客户端的开发者工具：JSON 格式化、YAML 校验、正则测试、Cron 解析、Base64 / URL / JWT 编解码、时间戳转换。所有处理都在浏览器本地完成，数据不上传。",
  },
  nav: {
    search: "搜索",
    searchPlaceholder: "搜索工具…  例如 JSON、cron、base64",
    noResult: "没有匹配的工具",
    commandPalette: "命令面板",
    toggleTheme: "切换主题",
    github: "源码",
    backHome: "返回首页",
    privacy: "本地处理 · 数据不上传",
  },
  common: {
    input: "输入",
    output: "输出",
    result: "结果",
    options: "选项",
    copy: "复制",
    copied: "已复制",
    clear: "清空",
    paste: "粘贴",
    sample: "示例",
    swap: "交换",
    valid: "有效",
    invalid: "无效",
    error: "错误",
    emptyInput: "在上方粘贴或输入内容开始",
    bytes: (n: number) => `${n} 字节`,
    chars: (n: number) => `${n} 字符`,
    lines: (n: number) => `${n} 行`,
  },
  home: {
    heroKicker: "纯本地 · 零上传 · 即开即用",
    heroTitleA: "开发者的",
    heroTitleB: "趁手工具",
    heroSub: "格式化、校验、编解码、时间换算——常用的小工具，集中在一个干净、快、纯前端的地方。",
    open: "打开",
    allTools: "全部工具",
    toolCount: (n: number) => `${n} 个工具`,
  },
  footer: {
    builtWith: "用 Next.js 构建 · 部署于 Vercel",
    localOnly: "所有工具均在浏览器本地运行，输入内容不会离开你的设备。",
  },
} as const;

export type Dict = typeof zh;
