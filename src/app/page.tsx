import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Star,
  Wheat,
} from "lucide-react";
import { PDP } from "@/data/pdp";

export const metadata: Metadata = {
  title: "Pain du Père (PDP) — Maison mère du pain perdu à Lille",
  description:
    "Pains perdus salés, brioches perdues sucrées et foodbike privatisable à Lille. Boutique au 6 rue des Ponts de Comines, Vieux-Lille · ★ 5,0 / 5 (323 avis Google).",
  alternates: {
    canonical: "/",
  },
};

const RENDEZ_VOUS = [
  {
    titlePrefix: "Pain perdu",
    titleAccent: ") Salé (",
    description: "Tatie Cabri, Oncle Welsh, Papa Poule et Burger du Père.",
    image: "/images/plat-oncle-welsh.jpg",
    imageAlt: "Oncle Welsh — pain perdu salé au cheddar fondu et bière",
    href: "/la-carte#sale",
    cta: "Découvrir le salé",
    badgeBg: "bg-[#F6E59C]",
  },
  {
    titlePrefix: "Brioche perdue",
    titleAccent: ") Sucrée (",
    description: "Classique, Mamie Cookie, l'Île du Père, Dulce de Pépé, Sœur Tatin…",
    image: "/images/brioche-chocolat-mms.jpg",
    imageAlt: "Brioche perdue sucrée au chocolat et éclats gourmands",
    href: "/la-carte#sucree",
    cta: "Découvrir le sucré",
    badgeBg: "bg-[#C6DDF0]",
  },
  {
    titlePrefix: "Foodbike",
    titleAccent: ") Privatisations (",
    description: "Triporteur tout équipé de 2,75 m², dès 20 personnes pour vos événements.",
    image: "/images/foodbike-vieux-lille.jpg",
    imageAlt: "Antoine derrière le foodbike Pain du Père dans le Vieux-Lille",
    href: "/foodbike",
    cta: "Privatiser le foodbike",
    badgeBg: "bg-[#F5F0E4]",
  },
] as const;

export default function HomePage() {
  return (
    <div>
      {/* BLOC 1 — Hero split lumineux */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#3E1C0A]/15 bg-[#FBF8F1] px-3.5 py-1.5 text-xs font-bold text-[#3E1C0A]">
              <span className="inline-flex items-center gap-1 text-[#3E1C0A]">
                <Star className="h-3.5 w-3.5 fill-[#F6E59C] text-[#3E1C0A]" aria-hidden="true" />
                {PDP.rating.value} / 5
              </span>
              <span aria-hidden="true">·</span>
              <span>{PDP.rating.count} avis Google</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#4AA7C2]">Vieux-Lille</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#3E1C0A] sm:text-5xl lg:text-[3.35rem]">
              Maison mère du{" "}
              <span className="inline-block rounded-xl bg-[#F6E59C] px-2.5 py-0.5 pdp-cartouche">
                pain perdu
              </span>
            </h1>

            <div className="mt-6 space-y-2 text-sm font-medium text-[#3E1C0A]/85 sm:text-base">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#4AA7C2]" aria-hidden="true" />
                <span>{PDP.address.full}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#4AA7C2]" aria-hidden="true" />
                <span>{PDP.hoursShort}</span>
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/la-carte"
                className="inline-flex items-center gap-2 rounded-full bg-[#3E1C0A] px-6 py-3.5 text-sm font-bold text-[#F6E59C] transition-transform hover:-translate-y-0.5 hover:bg-[#3E1C0A]/92 sm:text-base"
              >
                Voir la carte
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PDP.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#3E1C0A]/25 bg-[#FBF8F1] px-5 py-3.5 text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A] hover:bg-[#C6DDF0]/50"
              >
                <MapPin className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
                Itinéraire Google Maps
              </a>
              <a
                href={PDP.contact.phoneBoutiqueHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#3E1C0A]/25 bg-[#FBF8F1] px-5 py-3.5 text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A] hover:bg-[#F6E59C]"
              >
                <Phone className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
                Appeler
              </a>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border-2 border-[#3E1C0A]/15 bg-[#FBF8F1] shadow-[0_14px_35px_-20px_rgba(62,28,10,0.45)]">
              <div className="aspect-[16/10] w-full">
                <img
                  src="/images/hero-trio-pains-perdus.jpg"
                  alt="Trois pains perdus salés signés Pain du Père à Lille"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-dashed border-[#3E1C0A] bg-[#F6E59C] px-4 py-1.5 text-xs font-bold text-[#3E1C0A] sm:absolute sm:-bottom-4 sm:left-6 sm:mt-0 sm:shadow-sm">
              <Wheat className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pain de Tourcoing · Ingrédients &lt; 40 km</span>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 2 — Nos 3 rendez-vous */}
      <section className="border-y border-[#3E1C0A]/12 bg-[#FBF8F1] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4AA7C2]">
                Sur place, à emporter ou chez vous
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#3E1C0A] sm:text-4xl">
                Nos 3 rendez-vous
              </h2>
            </div>
            <Link
              href="/la-carte"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3E1C0A] underline decoration-[#4AA7C2] decoration-2 underline-offset-4 hover:text-[#4AA7C2]"
            >
              Toute la nouvelle carte
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {RENDEZ_VOUS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#3E1C0A]/15 bg-[#F5F0E4] transition-all duration-200 hover:-translate-y-1 hover:border-[#3E1C0A]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-extrabold text-[#3E1C0A]">
                    {card.titlePrefix}{" "}
                    <span
                      className={`inline-block rounded-lg px-2 py-0.5 text-base font-bold ${card.badgeBg}`}
                    >
                      {card.titleAccent}
                    </span>
                  </h3>
                  <p className="font-menu-serif mt-2.5 flex-1 text-base leading-snug text-[#3E1C0A]/80">
                    {card.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#3E1C0A] group-hover:text-[#4AA7C2]">
                    {card.cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* BLOC 3 — La table du 6 rue des Ponts de Comines */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-18">
        <div className="grid items-center gap-8 rounded-[2rem] border border-[#3E1C0A]/15 bg-[#FBF8F1] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="aspect-square w-full overflow-hidden rounded-3xl border border-[#3E1C0A]/15">
              <img
                src="/images/boutique-table-pains-perdus.jpg"
                alt="Table conviviale de la boutique Pain du Père au 6 rue des Ponts de Comines à Lille"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-block rounded-xl bg-[#C6DDF0] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#3E1C0A] pdp-cartouche">
              ) La table du 6 rue des Ponts de Comines (
            </span>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#3E1C0A] sm:text-4xl">
              Du foodbike de juin 2025 à la boutique du Vieux-Lille
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#3E1C0A]/85 sm:text-base">
              Fondé par <strong>{PDP.founder}</strong>, Pain du Père a d&apos;abord sillonné
              Lille en foodbike dès juin 2025 avant d&apos;ouvrir sa boutique en décembre 2025,
              entre la gare Lille-Flandres et la Grand&apos;Place.
            </p>

            <blockquote className="font-menu-serif mt-5 border-l-4 border-[#F6E59C] bg-[#F5F0E4] px-5 py-4 text-lg italic leading-relaxed text-[#3E1C0A]">
              « {PDP.quote} »
              <footer className="mt-2 font-sans text-xs font-bold not-italic uppercase tracking-wider text-[#3E1C0A]/65">
                — {PDP.founder}, fondateur de Pain du Père
              </footer>
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/la-boutique"
                className="inline-flex items-center gap-2 rounded-full bg-[#3E1C0A] px-5 py-3 text-sm font-bold text-[#FBF8F1] transition-colors hover:bg-[#3E1C0A]/90"
              >
                Infos &amp; Horaires de la boutique
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={PDP.links.deliveroo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3E1C0A]/25 bg-[#F5F0E4] px-4 py-3 text-sm font-bold text-[#3E1C0A] transition-colors hover:bg-[#C6DDF0]"
              >
                Deliveroo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PDP.links.sumupBookings}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3E1C0A]/25 bg-[#F5F0E4] px-4 py-3 text-sm font-bold text-[#3E1C0A] transition-colors hover:bg-[#F6E59C]"
              >
                SumUp Bookings
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
