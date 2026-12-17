import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Afifi | Developer portfolio",
  description: "A selection of developer projects, including AI Mail Butler.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className="dark h-full"><body className="min-h-full antialiased">{children}</body></html>;
}
