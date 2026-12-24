import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Afifi | Developer portfolio",
  description: "A selection of developer projects, including AI Mail Butler.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="h-full"><body className={`${inter.className} min-h-full antialiased`}>{children}</body></html>;
}
