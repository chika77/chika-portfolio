import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Chika Enudi, Product Manager", description: "Product Manager in Lagos. Streaming, mobility, e-commerce and travel products." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;700&display=swap"/></head><body>{children}</body></html>;
}
