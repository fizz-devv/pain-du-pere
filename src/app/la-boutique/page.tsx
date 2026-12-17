import type { Metadata } from "next";
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Wheat,
} from "lucide-react";
import { PAYMENTS_LIST, PDP, SERVICES_LIST } from "@/data/pdp";

export const metadata: Metadata = {
  title: "La Boutique & Infos — Horaires, accès & services à Lille",
  description:
    "Toutes les infos pratiques de la boutique Pain du Père au 6 rue des Ponts de Comines, 59800 Lille : horaires, itinéraire Google Maps, services, titres-restaurant et contrôle Alim'confiance Satisfaisant.",
  alternates: {
    canonical: "/la-boutique",
  },
};

export default function LaBoutiquePage() {
  return (
    <div>
      {/* BLOC 1 — Horaires (cadre vichy bleu ciel) & Accès */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-12">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Horaires dans cadre vichy bleu ciel */}
          <div className="lg:col-span-5">
            <div className="vichy-sky h-full rounded-[2rem] border-2 border-[#3E1C0A]/20 p-4 sm:p-6">
              <div className="flex h-full flex-col justify-between rounded-3xl border-2 border-dashed border-[#3E1C0A] bg-[#FBF8F1]/96 p-6">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#F6E59C] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#3E1C0A]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    Service continu
                  </div>
                  <h1 className="mt-4 font-display text-3xl font-extrabold text-[#3E1C0A]">
                    ) Horaires (
                  </h1>

                  <dl className="mt-6 space-y-3">
                    {PDP.hours.map((slot) => (
                      <div
                        key={slot.days}
                        className="flex items-center justify-between gap-4 border-b border-dashed border-[#3E1C0A]/20 pb-3 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-display text-base font-bold text-[#3E1C0A]">
                          {slot.days}
                        </dt>
                        <dd
                          className={`rounded-full px-3 py-1 text-sm font-bold ${
                            slot.open
                              ? "bg-[#C6DDF0]/70 text-[#3E1C0A]"
                              : "bg-[#F5F0E4] text-[#3E1C0A]/60"
                          }`}
                        >
                          {slot.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <p className="mt-6 text-xs font-semibold text-[#3E1C0A]/70">
                  Boutique · {PDP.address.street}, {PDP.address.postalCode}{" "}
                  {PDP.address.city}
                </p>
              </div>
            </div>
          </div>

          {/* Accès & Contact direct */}
          <div className="flex flex-col justify-between rounded-[2rem] border border-[#3E1C0A]/15 bg-[#FBF8F1] p-6 sm:p-8 lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4AA7C2]">
                Vieux-Lille · Centre-ville
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#3E1C0A] sm:text-4xl">
                6 rue des Ponts de Comines, 59800 Lille
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3E1C0A]/80 sm:text-base">
                {PDP.address.landmark}. Sur place en salle ou en terrasse
                extérieure, et à emporter.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={PDP.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-2xl bg-[#3E1C0A] px-5 py-4 text-center text-sm font-bold text-[#F6E59C] transition-transform hover:-translate-y-0.5 sm:text-base"
              >
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                Itinéraire Google Maps
              </a>

              <a
                href={PDP.contact.phoneBoutiqueHref}
                className="flex items-center justify-center gap-2.5 rounded-2xl bg-[#F6E59C] px-5 py-4 text-center text-sm font-bold text-[#3E1C0A] transition-transform hover:-translate-y-0.5 sm:text-base"
              >
                <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />
                {PDP.contact.phoneBoutiqueDisplay}
              </a>

              <a
                href={PDP.contact.emailHref}
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#3E1C0A]/25 bg-[#F5F0E4] px-5 py-4 text-center text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A] hover:bg-[#C6DDF0]/50"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#4AA7C2]" aria-hidden="true" />
                {PDP.contact.email}
              </a>

              <a
                href={PDP.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#3E1C0A]/25 bg-[#F5F0E4] px-5 py-4 text-center text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A] hover:bg-[#C6DDF0]/50"
              >
                <Instagram className="h-5 w-5 shrink-0 text-[#4AA7C2]" aria-hidden="true" />
                Instagram {PDP.links.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 2 — Services, Paiements & Hygiène */}
      <section className="border-y border-[#3E1C0A]/12 bg-[#FBF8F1] py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Services & Hygiène */}
            <div className="rounded-3xl border border-[#3E1C0A]/15 bg-[#F5F0E4] p-6 sm:p-7">
              <h2 className="font-display text-2xl font-extrabold text-[#3E1C0A]">
                Services &amp; Hygiène
              </h2>

              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {SERVICES_LIST.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-2 text-sm font-medium text-[#3E1C0A]/90"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#4AA7C2]"
                      aria-hidden="true"
                    />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-[#3E1C0A]/40 bg-[#C6DDF0]/45 p-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#3E1C0A]"
                  aria-hidden="true"
                />
                <div className="text-sm">
                  <p className="font-display font-extrabold text-[#3E1C0A]">
                    Alim&apos;confiance : Satisfaisant
                  </p>
                  <p className="text-xs text-[#3E1C0A]/80">
                    Contrôle sanitaire officiel (DGAL) du 05/08/2026 — Maîtrise
                    des risques satisfaisante.
                  </p>
                </div>
              </div>
            </div>

            {/* Moyens de paiement */}
            <div className="rounded-3xl border border-[#3E1C0A]/15 bg-[#F5F0E4] p-6 sm:p-7">
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-[#4AA7C2]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-[#3E1C0A]">
                  Moyens de paiement
                </h2>
              </div>

              <p className="mt-3 text-sm text-[#3E1C0A]/80">
                Règlements acceptés en boutique, dont les principaux titres-restaurant :
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {PAYMENTS_LIST.map((payment) => (
                  <span
                    key={payment}
                    className="rounded-full border border-[#3E1C0A]/15 bg-[#FBF8F1] px-3.5 py-2 text-xs font-bold text-[#3E1C0A]"
                  >
                    {payment}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 3 — Notre histoire en bref */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid items-center gap-8 rounded-[2rem] border border-[#3E1C0A]/15 bg-[#FBF8F1] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="aspect-square w-full overflow-hidden rounded-3xl border border-[#3E1C0A]/15">
              <img
                src="/images/boutique-table-pains-perdus.jpg"
                alt="Table garnie de pains perdus à la boutique Pain du Père à Lille"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F6E59C] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#3E1C0A]">
              <Wheat className="h-3.5 w-3.5" aria-hidden="true" />
              Sourcing local · &lt; 40 km de Lille
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#3E1C0A] sm:text-4xl">
              Notre histoire en bref
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#3E1C0A]/85 sm:text-base">
              <p>
                Né d&apos;un repas de famille improvisé par{" "}
                <strong>{PDP.founder}</strong>, Pain du Père a vu le jour en
                juin 2025 sous la forme d&apos;un foodbike de 2,75 m² dans les
                rues de Lille, avant d&apos;ouvrir sa boutique en décembre 2025
                au 6 rue des Ponts de Comines.
              </p>
              <p>
                Le pain artisanal est fourni par un{" "}
                <strong>boulanger de Tourcoing</strong> et les autres
                ingrédients sont sourcés à{" "}
                <strong>moins de 40 km de Lille</strong>, avec du poulet halal
                et du bœuf des Hauts-de-France.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
