"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

const links = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/uses", label: "Uses" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement | null>(null);

  // NOTE: we grab both theme and resolvedTheme to be robust if theme === "system"
  const { theme, resolvedTheme, setTheme } = useTheme();

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => pathname === href;

  // Derive the actual theme that’s active in the UI
  const currentTheme = theme === "system" ? resolvedTheme : theme;

  const toggleTheme = () => setTheme(currentTheme === "dark" ? "light" : "dark");

  const ThemeIcon = () =>
    mounted ? <span aria-hidden>{currentTheme === "dark" ? "☀️" : "🌙"}</span> : <span aria-hidden>🌙</span>;

  return (
    <nav className="h-full w-full flex items-center justify-between">
      <Link href="/" className="font-display text-2xl font-semibold tracking-tight">
        Home
      </Link>

      {/* Desktop */}
      <div className="hidden md:flex items-center gap-6">
      <ul className="flex items-center gap-10 list-none font-display">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              className={`text-lg font-semibold tracking-tight transition hover:opacity-75 ${
                isActive(href) ? "opacity-60" : ""
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

        <button
          type="button"
          aria-label="Toggle theme"
          aria-pressed={mounted ? currentTheme === "dark" : undefined}
          onClick={toggleTheme}
          className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm
                     hover:bg-slate-50 dark:hover:bg-gray-800 transition"
        >
          <ThemeIcon />
        </button>
      </div>

      {/* Mobile: theme toggle + menu */}
      <div className="md:hidden flex items-center gap-2">
        <button
          type="button"
          aria-label="Toggle theme"
          aria-pressed={mounted ? currentTheme === "dark" : undefined}
          onClick={toggleTheme}
          className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 p-2
                     hover:bg-slate-50 dark:hover:bg-gray-800 transition"
        >
          <ThemeIcon />
        </button>

        <button
          aria-label="Open menu"
          className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 p-2"
          onClick={() => setOpen(true)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" />
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <>
          <div className="fixed inset-0 bg-black/40 md:hidden z-50" 
          onClick={() => setOpen(false)} />

          <div
            ref={panelRef}
            className="fixed right-0 top-0 h-full w-72 bg-white dark:bg-gray-950 shadow-2xl p-6 flex flex-col md:hidden
                       border-l border-gray-200 dark:border-gray-800 z-50"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-lg">Menu</span>
              <button
                aria-label="Close menu"
                className="inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 p-2"
                onClick={() => setOpen(false)}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6l12 12M18 6l-12 12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </div>

            <nav className="mt-6 space-y-2">
              {links.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="block py-2 text-lg rounded-md hover:bg-slate-50 dark:hover:bg-gray-800"
                >
                  {label}
                </Link>
              ))}

              <button
                type="button"
                aria-label="Toggle theme"
                onClick={toggleTheme}
                className="mt-4 inline-flex items-center justify-center rounded-md border border-gray-300 dark:border-gray-700 px-3 py-2 text-sm
                           hover:bg-slate-50 dark:hover:bg-gray-800 w-full"
              >
                <ThemeIcon />
                <span className="ml-2">
                  {mounted && currentTheme === "dark" ? "Light mode" : "Dark mode"}
                </span>
              </button>
            </nav>

            <div className="mt-auto pt-6 text-sm text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} Julio Lemos
            </div>
          </div>
        </>
      )}
    </nav>
  );
}
