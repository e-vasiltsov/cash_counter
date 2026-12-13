import type { Metadata, Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { bootScript } from "@/state/boot-script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cash Ledger Pro",
  description: "Count your cash by denomination, in any currency.",
  appleWebApp: { capable: true, title: "Cash Ledger Pro", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ff9500",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
