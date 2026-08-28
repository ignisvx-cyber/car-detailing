import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Detail Studio — Modelo Ignis",
  description:
    "Experiência demonstrativa premium para estética automotiva, criada pela Ignis Soluções Digitais.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
