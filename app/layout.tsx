
import type { Metadata } from "next";
import Script from "next/script";  
import "./globals.css";
import Nav from "@/components/Nav";
import Providers from "./providers";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "My Portfolio - Julio Lemos",
  description: "Portfolio split into pages with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${inter.variable} h-full`}
    >

      <head>
        {/* Set .dark / .light on <html> ASAP */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`try {
              var key='ui-theme';
              var stored=localStorage.getItem(key);
              var sys = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
              var theme = !stored || stored==='system' ? sys : stored;
              var r=document.documentElement;
              r.classList.remove('light','dark');
              r.classList.add(theme);
            } catch(e) { /* no-op */ }`}
        </Script>
      </head>

      <body
        className="
          h-[100svh] md:h-dvh                
          overflow-hidden                     
          bg-white text-slate-900
          dark:bg-gray-950 dark:text-slate-100
          transition-colors duration-300
        "
      >
        <Providers>

          {/* Header (fixed 64px) */}
          <header className="h-[64px] border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 overflow-hidden">
            <div className="container h-full flex items-center">
              <Nav />
            </div>
          </header>

          <main
              id="content"
              className="
                container
                min-h-0 overflow-y-auto
                h-[calc(100svh-64px)] md:h-[calc(100dvh-64px)]
                [scrollbar-gutter:stable] md:[scrollbar-gutter:stable_both-edges]
                [padding-bottom:calc(64px+env(safe-area-inset-bottom))]
                pt-12 md:pt-16
              "
              >
              {children}
            </main>


          {/* Footer is truly fixed to the bottom */}
          <footer
            className="
              fixed inset-x-0 bottom-0
              h-[64px]
              border-t border-gray-200 dark:border-gray-800
              bg-white dark:bg-gray-950
              overflow-hidden z-20
            "
          >
            <div className="container h-full flex items-center justify-center leading-none">
              <span className="text-sm text-slate-500 dark:text-slate-400">
                © {new Date().getFullYear()} Julio Lemos
              </span>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
