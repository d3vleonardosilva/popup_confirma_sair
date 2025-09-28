import type { ReactNode } from "react";
import "./css/globals.css"; // caminho correto para o globals.css
import { Geist, Geist_Mono } from "next/font/google";

// Configuração das fontes do Google
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-gray-100 font-sans">{children}</body>
    </html>
  );
}
