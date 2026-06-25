/** 极简 className 合并：过滤 falsy 后用空格连接。保持纪律、不传入冲突类即可，免去额外依赖。 */
export function cn(...inputs: Array<string | false | null | undefined>): string {
  return inputs.filter(Boolean).join(" ");
}
