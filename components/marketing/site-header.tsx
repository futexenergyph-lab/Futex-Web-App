"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Packages & Pricing" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1830]/95 text-white backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="rounded-lg bg-white p-1">
            <Image
              src="/images/logo-mark.png"
              alt="FUTEX"
              width={64}
              height={64}
              className="h-9 w-9 object-contain"
            />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-wide">
              FUTEX ENERGY
            </span>
            <span className="block text-[10px] text-white/60">
              Future-Ready Power Solutions
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Link href="/login">Staff Login</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="rounded-full bg-[#22b14c] px-5 font-bold hover:bg-[#16923c]"
          >
            <Link href="/contact#book">Book Now</Link>
          </Button>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="text-white hover:bg-white/10 hover:text-white md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>
      {open && (
        <div className="border-t border-white/10 md:hidden">
          <div className="container flex flex-col gap-1 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium hover:bg-white/10"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-2 px-3">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex-1 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <Link href="/login">Staff Login</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="flex-1 bg-[#22b14c] font-bold hover:bg-[#16923c]"
              >
                <Link href="/contact#book">Book Now</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
