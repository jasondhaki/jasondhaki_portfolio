import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { fontClasses } from "@/lib/site";

export const metadata: Metadata = { title: "Page not found | Jason Dhaki" };

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontClasses}>
      <body className="antialiased">
        <main className="shell flex min-h-dvh flex-col items-start justify-center gap-6">
          <h1 className="section-title">This page doesn’t exist</h1>
          <p className="max-w-prose text-lg text-muted">
            The link may be old or mistyped. Everything on this site is on the home page.
          </p>
          <Link href="/" className="btn btn-primary">Go to the home page</Link>
        </main>
      </body>
    </html>
  );
}
