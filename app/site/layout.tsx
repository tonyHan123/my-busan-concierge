// app/(site)/layout.tsx
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import "@/app/globals.css";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Nav />
        <main className="pt-[60px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur border-b">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-wide text-lg">
          BUSAN ELITE CONCIERGE
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="/#intro" className="hover:opacity-70">Introduction</a>
          <Link href="/services/medical" className="hover:opacity-70">Medical / K-beauty</Link>
          <Link href="/services/business" className="hover:opacity-70">Business</Link>
          <Link href="/services/tourism" className="hover:opacity-70">Tourism</Link>
          <Link href="/services/accommodation" className="hover:opacity-70">Accommodation</Link>
          <a href="/#contact" className="hover:opacity-70">Contact</a>
          <a href="/#contact">
            <Button className="rounded-2xl">Get Your Quote</Button>
          </a>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t bg-white">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          © {new Date().getFullYear()} Busan Elite Concierge. All rights reserved.
        </div>
        <div className="text-sm text-slate-600 flex gap-4">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
        </div>
      </div>
    </footer>
  );
}
