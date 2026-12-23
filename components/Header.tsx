"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Content, Lang } from "@/data/content";

export default function Header({ t, lang }: { t: Content["nav"]; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const other: Lang = lang === "en" ? "fr" : "en";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ground">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#main" className="font-display text-lg font-semibold">
          Jason Dhaki
        </a>
        <button
          ref={toggleRef}
          type="button"
          className="-mr-3 min-h-11 px-3 font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? t.close : t.menu}
        </button>
        <nav
          id="site-nav"
          aria-label={t.label}
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-b border-line bg-ground px-5 py-3 lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0`}
        >
          {t.links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-lg hover:text-lime lg:min-h-11 lg:text-base"
            >
              {link.label}
            </a>
          ))}
          <Link
            href={other === "fr" ? "/fr" : "/"}
            hrefLang={other}
            lang={other}
            className="flex min-h-12 items-center text-lg text-periwinkle hover:text-lime lg:min-h-11 lg:text-base"
          >
            {t.switchLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
