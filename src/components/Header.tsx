"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { PDP } from "@/data/pdp";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/la-carte", label: "La Carte" },
  { href: "/foodbike", label: "Foodbike" },
  { href: "/la-boutique", label: "La Boutique" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#3E1C0A]/15 bg-[#F5F0E4]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setOpen(false)}
        >
          <img
            src="/images/logo-pdp.png"
            alt="Logo Pain du Père — PDP"
            width={48}
            height={48}
            className="h-11 w-11 rounded-full object-contain transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-extrabold tracking-tight text-[#3E1C0A] sm:text-xl">
              Pain du Père
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3E1C0A]/70">
              Lille · Vieux-Lille
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#3E1C0A] text-[#FBF8F1]"
                    : "text-[#3E1C0A] hover:bg-[#F6E59C]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop quick CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={PDP.contact.phoneBoutiqueHref}
            className="inline-flex items-center gap-2 rounded-full border border-[#3E1C0A]/25 bg-[#FBF8F1] px-4 py-2 text-sm font-semibold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A] hover:bg-[#F6E59C]"
          >
            <Phone className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
            <span>{PDP.contact.phoneBoutiqueDisplay}</span>
          </a>
        </div>

        {/* Mobile burger button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3E1C0A]/20 bg-[#FBF8F1] text-[#3E1C0A] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {open && (
        <div className="border-t border-[#3E1C0A]/15 bg-[#FBF8F1] px-4 py-4 md:hidden">
          <nav aria-label="Navigation mobile" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    active
                      ? "bg-[#3E1C0A] text-[#FBF8F1]"
                      : "text-[#3E1C0A] hover:bg-[#F6E59C]/60"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-wrap gap-2 border-t border-[#3E1C0A]/10 pt-4">
            <a
              href={PDP.contact.phoneBoutiqueHref}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#3E1C0A] px-4 py-2.5 text-sm font-semibold text-[#FBF8F1]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {PDP.contact.phoneBoutiqueDisplay}
            </a>
            <a
              href={PDP.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#3E1C0A]/25 bg-[#F5F0E4] px-4 py-2.5 text-sm font-semibold text-[#3E1C0A]"
            >
              {PDP.links.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
