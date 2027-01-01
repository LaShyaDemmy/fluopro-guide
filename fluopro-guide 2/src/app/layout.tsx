import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fluopro Launch Guide",
  description: "Interactive chronological guide to launching Fluopro toothpaste",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} min-h-screen bg-[var(--color-fluopro-bg)] text-[var(--color-fluopro-dark)]`}>
        {children}
      </body>
    </html>
  );
}
