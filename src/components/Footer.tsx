import Link from "next/link";
import { Instagram, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { PDP } from "@/data/pdp";

export function Footer() {
  return (
    <footer className="border-t-2 border-dashed border-[#3E1C0A]/30 bg-[#3E1C0A] text-[#F5F0E4] pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand signature with stamp */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F6E59C] p-2">
                <img
                  src="/images/logo-pdp-tampon.png"
                  alt="Tampon Pain du Père"
                  width={44}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-xl font-extrabold text-[#F6E59C]">
                  {PDP.name}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6DDF0]">
                  {PDP.tagline}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F5F0E4]/80">
              Pains perdus salés, brioches perdues sucrées et foodbike privatisable à Lille.
            </p>
            <p className="mt-3 inline-block rounded-full border border-dashed border-[#F6E59C]/50 px-3 py-1 text-xs font-bold tracking-wider text-[#F6E59C]">
              {PDP.motto}
            </p>
          </div>

          {/* Boutique & Horaires */}
          <div className="md:col-span-4">
            <h2 className="font-display text-base font-bold text-[#F6E59C]">
              ) La Boutique (
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E4]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6DDF0]" aria-hidden="true" />
                <a
                  href={PDP.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#F6E59C]/40 underline-offset-4 hover:text-[#F6E59C]"
                >
                  {PDP.address.full}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#C6DDF0]" aria-hidden="true" />
                <a
                  href={PDP.contact.phoneBoutiqueHref}
                  className="hover:text-[#F6E59C]"
                >
                  Boutique : {PDP.contact.phoneBoutiqueDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C6DDF0]" aria-hidden="true" />
                <a
                  href={PDP.contact.emailHref}
                  className="hover:text-[#F6E59C]"
                >
                  {PDP.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-4 rounded-xl bg-[#F5F0E4]/10 px-3.5 py-2.5 text-xs text-[#F5F0E4]/90">
              <p className="font-semibold text-[#F6E59C]">Horaires boutique</p>
              <p className="mt-1">Mar – Jeu : 10h00 – 18h30</p>
              <p>Ven – Sam : 10h00 – 21h00 · Lun & Dim : Fermé</p>
            </div>
          </div>

          {/* Navigation & Liens utiles */}
          <div className="md:col-span-4">
            <h2 className="font-display text-base font-bold text-[#F6E59C]">
              ) Navigation & Commande (
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <Link href="/" className="text-[#F5F0E4]/85 hover:text-[#F6E59C]">
                Accueil
              </Link>
              <Link href="/la-carte" className="text-[#F5F0E4]/85 hover:text-[#F6E59C]">
                La Carte
              </Link>
              <Link href="/foodbike" className="text-[#F5F0E4]/85 hover:text-[#F6E59C]">
                Foodbike
              </Link>
              <Link href="/la-boutique" className="text-[#F5F0E4]/85 hover:text-[#F6E59C]">
                La Boutique
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={PDP.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0E4]/12 px-3.5 py-2 text-xs font-semibold text-[#F5F0E4] transition-colors hover:bg-[#F6E59C] hover:text-[#3E1C0A]"
              >
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                {PDP.links.instagramHandle}
              </a>
              <a
                href={PDP.links.deliveroo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0E4]/12 px-3.5 py-2 text-xs font-semibold text-[#F5F0E4] transition-colors hover:bg-[#C6DDF0] hover:text-[#3E1C0A]"
              >
                Deliveroo
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={PDP.links.sumupBookings}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F0E4]/12 px-3.5 py-2 text-xs font-semibold text-[#F5F0E4] transition-colors hover:bg-[#F6E59C] hover:text-[#3E1C0A]"
              >
                SumUp Bookings
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#F5F0E4]/15 pt-6 text-xs text-[#F5F0E4]/65 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {PDP.name} — {PDP.legal.companyName} · Lille.
          </p>
          <Link
            href="/mentions-legales"
            className="underline decoration-[#F5F0E4]/30 underline-offset-4 hover:text-[#F6E59C]"
          >
            Mentions légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
