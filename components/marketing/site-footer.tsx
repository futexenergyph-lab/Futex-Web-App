import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Phone,
  MapPin,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { COMPANY, ACCREDITATION } from "@/lib/company";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b1830] text-[#aebcd4]">
      <div className="container grid gap-10 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="rounded-lg bg-white p-1">
              <Image
                src="/images/logo-mark.png"
                alt="FUTEX"
                width={64}
                height={64}
                className="h-10 w-10 object-contain"
              />
            </span>
            <span className="leading-tight">
              <span className="block text-base font-bold text-white">
                FUTEX ENERGY
              </span>
              <span className="block text-[10px] text-white/50">
                Future-Ready Power Solutions
              </span>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm">
            {COMPANY.legalName} — {COMPANY.tagline}. {ACCREDITATION.title}{" "}
            building the Philippines&apos; complete energy ecosystem.
          </p>
          <p className="mt-3 flex items-center gap-2 text-xs">
            <ShieldCheck className="h-4 w-4 text-[#35d06a]" />
            DOE Accreditation No. {ACCREDITATION.number}
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-white">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/packages" className="hover:text-white">Packages &amp; Pricing</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/login" className="hover:text-white">Staff Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.1em] text-white">
            Get in Touch
          </h3>
          <ul className="space-y-2 text-sm">
            {COMPANY.phones.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#35d06a]" /> {p}
              </li>
            ))}
            <li>
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <Facebook className="h-4 w-4 text-[#35d06a]" />{" "}
                {COMPANY.facebookHandle}
              </a>
            </li>
            <li>
              <a
                href={COMPANY.messenger}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-[#35d06a]" />{" "}
                {COMPANY.messengerName}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#35d06a]" />
              <span>
                <span className="block font-medium text-white">
                  Main Office &amp; Showroom
                </span>
                {COMPANY.mainOffice}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="container flex flex-wrap items-center justify-between gap-2 text-xs">
          <span>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights
            reserved.
          </span>
          <span>A Future-Ready Clean Energy Company</span>
        </div>
      </div>
    </footer>
  );
}
