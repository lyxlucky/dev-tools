import type { Metadata, Viewport } from "next";
import "./globals.css";

import { ThemeProvider } from "@/components/shell/theme-provider";
import { AppShell } from "@/components/shell/app-shell";
import { FontProvider } from "@/components/shell/font-provider";
import { zh } from "@/lib/i18n/zh";

export const metadata: Metadata = {
  title: {
    default: `${zh.app.name} — ${zh.app.tagline}`,
    template: `%s`,
  },
  description: zh.app.description,
  applicationName: zh.app.name,
  keywords: ["开发者工具", "JSON 格式化", "YAML", "正则", "cron", "Base64", "JWT", "时间戳", "devtools"],
  authors: [{ name: zh.app.name }],
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0b0e" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className="min-h-dvh font-sans antialiased">
        <ThemeProvider>
          <FontProvider>
            <AppShell>{children}</AppShell>
          </FontProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
