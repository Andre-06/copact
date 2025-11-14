import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Press_Start_2P } from 'next/font/google'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pressStart2P = Press_Start_2P({ 
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-press-start'
})

export const metadata: Metadata = {
  title: "COPACT - Sistema de Campeonato",
  description: "Sistema profissional para gestão de campeonatos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${pressStart2P.variable} ${geistSans.variable} ${geistMono.variable}`}>
      <body className={`${pressStart2P.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}