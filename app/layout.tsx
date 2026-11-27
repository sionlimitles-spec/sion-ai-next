import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SION AI — Your Intelligence. Your Ecosystem.",
  description: "Ekosistem AI modular lengkap. Chat, Agents, Plugins, Personality, Memory & Studio dalam satu platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}