import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/src/components/AppShell";

export const metadata: Metadata = {
  title: {
    default: "Foundry — Find good things from independent shops",
    template: "%s | Foundry",
  },
  description: "Discover thoughtful products and independent shops, all in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
