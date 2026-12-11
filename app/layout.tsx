import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { site, projects } from "@/content/site";
import { LagosClock, Effects, CommandPalette, PaletteButton, ThemeToggle, MobileMenu } from "@/components/Interactive";

export const metadata: Metadata = {
  metadataBase: new URL("https://chika-portfolio.vercel.app"),
  title: "Chika Enudi · Senior Product Manager",
  description: "Senior Product Manager in Lagos. 8+ years shipping streaming, mobility, e-commerce and travel products, including an operations platform used in 13 markets.",
  openGraph: { title: "Chika Enudi · Senior Product Manager", description: "I turn messy operations into products people actually use. 8+ years across streaming, mobility, e-commerce and travel.", type: "website" },
  twitter: { card: "summary_large_image", title: "Chika Enudi · Senior Product Manager", description: "I turn messy operations into products people actually use." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <nav className="nav" aria-label="Main">
          <div className="nav-in">
            <Link href="/" className="logo"><span className="dot" aria-hidden />chika<span className="dim">.enudi</span></Link>
            <div className="nav-links">
              <Link href="/#work">Work</Link>
              <Link href="/#ai">AI</Link>
              <Link href="/#experience">Experience</Link>
              <Link href="/#about">About</Link>
            </div>
            <div className="nav-right"><LagosClock /><PaletteButton /><ThemeToggle /><Link className="btn small" href="/#contact">Say hi</Link><MobileMenu /></div>
          </div>
        </nav>
        <main id="main">{children}</main>
        <footer className="foot">
          <div className="wrap foot-in">
            <span>© {new Date().getFullYear()} Chika Enudi</span>
            <span className="mono dim">Built with Next.js, prototyped with AI<span className="only-desk"> · press <kbd>⌘</kbd><kbd>K</kbd> to jump around</span></span>
          </div>
        </footer>
        <CommandPalette email={site.links.email} cv={site.cv} linkedin={site.links.linkedin} work={projects.map(p => ({ slug: p.slug, title: p.title }))} />
        <Effects />
      </body>
    </html>
  );
}
