import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Aditya Pratap Singh | Product Manager & AI Evangelist",
  description:
    "Portfolio of Aditya Pratap Singh — Product Manager, AI Evangelist, and builder at the intersection of product thinking and artificial intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jetbrainsMono.className} scanlines`}>
        {children}
      </body>
    </html>
  );
}
