import type { Metadata } from "next";
import {
  Bike,
  CalendarCheck,
  ExternalLink,
  Mail,
  Newspaper,
  Phone,
  Users,
} from "lucide-react";
import { PDP, PRESS_MENTIONS } from "@/data/pdp";

export const metadata: Metadata = {
  title: "Foodbike & Privatisations — Événements à Lille",
  description:
    "Privatisez le foodbike Pain du Père à Lille : triporteur tout équipé de 2,75 m², dès 20 personnes pour mariages, anniversaires, séminaires et afterworks (forfait dès 200 € / 3 h sur devis).",
  alternates: {
    canonical: "/foodbike",
  },
};

const STEPS = [
  {
    num: "01",
    title: "Date & lieu",
    text: "Indiquez la date, le lieu à Lille ou alentours et le nombre d'invités (dès 20 personnes).",
  },
  {
    num: "02",
    title: "Choix de la formule",
    text: "Pains perdus salés, brioches perdues sucrées ou formule mixte adaptés à votre événement.",
  },
  {
    num: "03",
    title: "Installation express",
    text: "Le triporteur de 2,75 m² débarque tout équipé et sert chaud en direct.",
  },
] as const;

export default function FoodbikePage() {
  return (
    <div>
      {/* BLOC 1 — Hero Foodbike */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-2xl bg-[#C6DDF0] px-4 py-1.5 font-display text-sm font-extrabold text-[#3E1C0A] pdp-cartouche">
              ) Foodbike ( · Privatisations Lille
            </span>

            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#3E1C0A] sm:text-5xl">
              Le pain perdu qui débarque sur vos événements
            </h1>

            <blockquote className="font-menu-serif mt-5 border-l-4 border-[#F6E59C] bg-[#FBF8F1] px-5 py-4 text-lg italic leading-relaxed text-[#3E1C0A]">
              « {PDP.foodbikeQuote} »
            </blockquote>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#3E1C0A]/15 bg-[#FBF8F1] p-3.5">
                <Bike className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-[#3E1C0A]">
                  2,75 m²
                </p>
                <p className="text-xs text-[#3E1C0A]/75">Triporteur tout équipé</p>
              </div>
              <div className="rounded-2xl border border-[#3E1C0A]/15 bg-[#FBF8F1] p-3.5">
                <Users className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-[#3E1C0A]">
                  Dès 20 pers.
                </p>
                <p className="text-xs text-[#3E1C0A]/75">
                  Mariages, séminaires, afterworks
                </p>
              </div>
              <div className="col-span-2 rounded-2xl border border-dashed border-[#3E1C0A] bg-[#F6E59C] p-3.5 sm:col-span-1">
                <CalendarCheck className="h-4 w-4 text-[#3E1C0A]" aria-hidden="true" />
                <p className="mt-1.5 font-display text-lg font-extrabold text-[#3E1C0A]">
                  Dès 200 € / 3 h
                </p>
                <p className="text-xs font-medium text-[#3E1C0A]/80">
                  Forfait sur devis
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border-2 border-[#3E1C0A]/15 bg-[#FBF8F1]">
              <div className="aspect-square w-full sm:aspect-[4/3]">
                <img
                  src="/images/foodbike-vieux-lille.jpg"
                  alt="Antoine derrière le foodbike Pain du Père sur une place pavée du Vieux-Lille"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 2 — Demander une privatisation */}
      <section className="border-y border-[#3E1C0A]/15 bg-[#F6E59C] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3E1C0A]/75">
              Mariages · Anniversaires · Séminaires · Afterworks
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#3E1C0A] sm:text-4xl">
              Demander une privatisation
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl border border-[#3E1C0A]/15 bg-[#FBF8F1] p-5"
              >
                <span className="inline-block rounded-full bg-[#C6DDF0] px-3 py-1 font-display text-xs font-extrabold text-[#3E1C0A]">
                  Étape {step.num}
                </span>
                <h3 className="mt-3 font-display text-xl font-extrabold text-[#3E1C0A]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3E1C0A]/80">
                  {step.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PDP.links.sumupBookings}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#3E1C0A] px-6 py-3.5 text-sm font-bold text-[#F6E59C] transition-transform hover:-translate-y-0.5 sm:text-base"
            >
              Réserver / Demander un créneau
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PDP.contact.privatisationMailto}
              className="inline-flex items-center gap-2 rounded-full border border-[#3E1C0A]/30 bg-[#FBF8F1] px-5 py-3.5 text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A]"
            >
              <Mail className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
              Envoyer un e-mail pré-rempli
            </a>
            <a
              href={PDP.contact.phoneFoodbikeHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#3E1C0A]/30 bg-[#FBF8F1] px-5 py-3.5 text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A]"
            >
              <Phone className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
              Foodbike : {PDP.contact.phoneFoodbikeDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* BLOC 3 — Ils en parlent à Lille */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex items-center gap-2.5">
          <Newspaper className="h-5 w-5 text-[#4AA7C2]" aria-hidden="true" />
          <h2 className="font-display text-3xl font-extrabold text-[#3E1C0A]">
            Ils en parlent à Lille
          </h2>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {PRESS_MENTIONS.map((item) => (
            <article
              key={item.media}
              className="flex flex-col justify-between rounded-3xl border border-[#3E1C0A]/15 bg-[#FBF8F1] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider">
                  <span className="text-[#4AA7C2]">{item.media}</span>
                  <span className="text-[#3E1C0A]/55">{item.date}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#3E1C0A]">
                  {item.title}
                </h3>
                <p className="font-menu-serif mt-2.5 text-base leading-relaxed text-[#3E1C0A]/80">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
