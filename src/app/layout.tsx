import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const inter = Inter({ subsets: ["latin"], weight: ['400', '500', '600', '700', '800'] });

export const metadata: Metadata = {
  title: "Budget Tracker - Anak Kos Edition",
  description: "Modern, offline-first budget tracker. Catat pengeluaran harianmu tanpa ribet.",
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark" style={{ colorScheme: 'dark' }}>
      <body className={`${inter.className} no-scrollbar bg-background text-foreground antialiased selection:bg-indigo-500/30`}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
