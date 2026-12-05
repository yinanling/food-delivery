/** 分转成人民币展示。整数不带小数，否则保留两位。 */
export function formatYuan(fen: number): string {
  const sign = fen < 0 ? "-" : "";
  const abs = Math.abs(Math.round(fen));
  const yuan = Math.floor(abs / 100);
  const cents = abs % 100;
  if (cents === 0) return `${sign}¥${yuan}`;
  return `${sign}¥${yuan}.${String(cents).padStart(2, "0")}`;
}

export function formatSales(count: number): string {
  if (count >= 10000) {
    const wan = count / 10000;
    return `${wan.toFixed(wan >= 10 ? 0 : 1)}万`;
  }
  return String(count);
}

export function spicyLabel(level: number): string | null {
  if (level <= 0) return null;
  if (level === 1) return "微辣";
  if (level === 2) return "中辣";
  return "特辣";
}

export function orderNo(id: number): string {
  return `WL${String(id).padStart(4, "0")}`;
}

export function formatWhen(timestamp: number): string {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(timestamp));
}

/** 只允许站内相对路径，避免登录后被带到外部网站。 */
export function safeNextPath(value: string | null | undefined): string {
  if (!value) return "/";
  if (!value.startsWith("/") || value.startsWith("//")) return "/";
  if (value.startsWith("/login") || value.startsWith("/register")) return "/";
  return value;
}
