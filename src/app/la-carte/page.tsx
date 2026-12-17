import type { Metadata } from "next";
import { ExternalLink, UtensilsCrossed } from "lucide-react";
import {
  FORMULES_TARIFS,
  PDP,
  REPERES_TARIFS,
  SALADE_SIDE_ITEMS,
  SALE_ITEMS,
  SUCREE_GALLERY,
  SUCREE_ITEMS,
} from "@/data/pdp";

export const metadata: Metadata = {
  title: "La Carte — Pains perdus salés, brioches sucrées & formules",
  description:
    "Découvrez la nouvelle carte Pain du Père à Lille : Tatie Cabri, Oncle Welsh, Papa Poule, Burger du Père, brioches perdues sucrées, salades, sides et formules boutique.",
  alternates: {
    canonical: "/la-carte",
  },
};

const ANCHOR_LINKS = [
  { href: "#sale", label: ") Salé (" },
  { href: "#sucree", label: ") Sucrée (" },
  { href: "#salade-side", label: "Salade ) & ( Side" },
  { href: "#formules", label: "Formules & Boissons" },
];

export default function LaCartePage() {
  return (
    <div>
      {/* En-tête sobre avec onglets d'ancrage + liens externes */}
      <section className="border-b border-[#3E1C0A]/12 bg-[#FBF8F1] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#4AA7C2]">
                <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                Nouvelle Carte · Sur place ou à emporter
              </p>
              <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight text-[#3E1C0A] sm:text-5xl">
                La Carte du Père
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PDP.links.deliveroo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3E1C0A]/25 bg-[#F5F0E4] px-4 py-2 text-xs font-bold text-[#3E1C0A] transition-colors hover:bg-[#C6DDF0]"
              >
                Deliveroo
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PDP.links.sumupBookings}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3E1C0A]/25 bg-[#F5F0E4] px-4 py-2 text-xs font-bold text-[#3E1C0A] transition-colors hover:bg-[#F6E59C]"
              >
                SumUp Bookings
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav
            aria-label="Accès rapide à la carte"
            className="mt-6 flex flex-wrap gap-2"
          >
            {ANCHOR_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full border border-dashed border-[#3E1C0A]/50 bg-[#F5F0E4] px-4 py-2 text-sm font-bold text-[#3E1C0A] transition-colors hover:border-[#3E1C0A] hover:bg-[#F6E59C]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* SECTION 1 — PAIN PERDU ) Salé ( */}
      <section
        id="sale"
        className="scroll-mt-24 bg-[#F5F0E4] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-block rounded-2xl bg-[#F6E59C] px-6 py-3 pdp-cartouche">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#3E1C0A] sm:text-3xl">
              PAIN PERDU <span className="text-[#4AA7C2]">)</span> Salé{" "}
              <span className="text-[#4AA7C2]">(</span>
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {SALE_ITEMS.map((item) => (
              <article
                key={item.name}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#3E1C0A]/15 bg-[#FBF8F1]"
              >
                {"image" in item && item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#3E1C0A]/10">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-[#3E1C0A]">
                      {item.name}
                    </h3>
                    <p className="font-menu-serif mt-2 text-lg leading-snug text-[#3E1C0A]/90">
                      {item.ingredients}
                    </p>
                  </div>

                  <div className="mt-4 space-y-1.5">
                    {"sauces" in item && item.sauces && (
                      <p className="text-xs font-semibold text-[#3E1C0A]/75">
                        <span className="uppercase tracking-wider text-[#4AA7C2]">
                          Sauce au choix :
                        </span>{" "}
                        {item.sauces}
                      </p>
                    )}
                    {"supplement" in item && item.supplement && (
                      <p className="inline-block rounded-full border border-dashed border-[#3E1C0A]/40 bg-[#F6E59C]/65 px-3 py-1 text-xs font-bold text-[#3E1C0A]">
                        + {item.supplement}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs font-medium text-[#3E1C0A]/75">
            *Origine des viandes : Poulet halal, Bœuf des Hauts-de-France.
          </p>
        </div>
      </section>

      {/* SECTION 2 — BRIOCHE PERDUE ) Sucrée ( */}
      <section
        id="sucree"
        className="scroll-mt-24 border-y border-[#3E1C0A]/15 bg-[#F6E59C] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-block rounded-2xl bg-[#F5F0E4] px-6 py-3 pdp-cartouche">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#3E1C0A] sm:text-3xl">
              BRIOCHE PERDUE <span className="text-[#4AA7C2]">)</span> Sucrée{" "}
              <span className="text-[#4AA7C2]">(</span>
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SUCREE_ITEMS.map((item) => (
              <article
                key={item.name}
                className="rounded-3xl border border-[#3E1C0A]/15 bg-[#FBF8F1] p-5"
              >
                <h3 className="font-display text-xl font-extrabold text-[#3E1C0A]">
                  {item.name}
                </h3>
                <p className="font-menu-serif mt-2 text-base leading-snug text-[#3E1C0A]/85">
                  {item.ingredients}
                </p>
              </article>
            ))}
          </div>

          {/* Glace strip */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#3E1C0A]/60 bg-[#FBF8F1]/85 px-5 py-3.5">
            <span className="font-display text-lg font-extrabold text-[#3E1C0A]">
              Glace en accompagnement
            </span>
            <span className="font-menu-serif text-base italic text-[#3E1C0A]">
              Vanille · Café · Bière
            </span>
          </div>

          {/* Galerie brioches sucrées */}
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SUCREE_GALLERY.map((photo) => (
              <figure
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-[#3E1C0A]/15 bg-[#FBF8F1]"
              >
                <div className="aspect-square w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="px-3 py-2 text-center text-xs font-bold text-[#3E1C0A]">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — SALADE ) & ( SIDE + Formules & Boissons */}
      <section
        id="salade-side"
        className="scroll-mt-24 bg-[#3E1C0A] py-14 text-[#F5F0E4] sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-block rounded-2xl bg-[#C6DDF0] px-6 py-3 text-[#3E1C0A] pdp-cartouche">
            <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              SALADE <span className="text-[#4AA7C2]">)</span> &amp;{" "}
              <span className="text-[#4AA7C2]">(</span> SIDE
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SALADE_SIDE_ITEMS.map((item) => (
              <article
                key={item.name}
                className="rounded-3xl border border-[#F6E59C]/25 bg-[#F5F0E4]/8 p-5"
              >
                <h3 className="font-display text-xl font-extrabold text-[#F6E59C]">
                  {item.name}
                </h3>
                <p className="font-menu-serif mt-2 text-base leading-snug text-[#F5F0E4]/90">
                  {item.ingredients}
                </p>
                {"sauces" in item && item.sauces && (
                  <p className="mt-3 text-xs font-semibold text-[#C6DDF0]">
                    Sauce : {item.sauces}
                  </p>
                )}
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#F5F0E4]/70">
            *Origine : Poulet halal.
          </p>

          {/* Encart Formules & repères tarifs boutique */}
          <div
            id="formules"
            className="scroll-mt-24 mt-12 rounded-[2rem] border-2 border-dashed border-[#F6E59C]/65 bg-[#FBF8F1] p-6 text-[#3E1C0A] sm:p-8"
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4AA7C2]">
                  Repères tarifs vérifiés en boutique
                </p>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-[#3E1C0A] sm:text-3xl">
                  Formules &amp; Boissons
                </h3>
              </div>
              <span className="rounded-full bg-[#F6E59C] px-3.5 py-1 text-xs font-bold text-[#3E1C0A]">
                Titres-restaurant acceptés
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              {/* Formules */}
              <div className="space-y-3">
                <h4 className="font-display text-base font-extrabold uppercase tracking-wider text-[#3E1C0A]/70">
                  Formules
                </h4>
                {FORMULES_TARIFS.map((f) => (
                  <div
                    key={f.label}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#3E1C0A]/12 bg-[#F5F0E4] px-4 py-3.5"
                  >
                    <div>
                      <p className="font-display text-lg font-extrabold text-[#3E1C0A]">
                        {f.label}
                      </p>
                      <p className="font-menu-serif text-sm text-[#3E1C0A]/80">
                        {f.detail}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#3E1C0A] px-3 py-1 font-display text-sm font-extrabold text-[#F6E59C]">
                      {f.price}
                    </span>
                  </div>
                ))}
              </div>

              {/* À la carte & Boissons */}
              <div className="space-y-3">
                <h4 className="font-display text-base font-extrabold uppercase tracking-wider text-[#3E1C0A]/70">
                  À la carte &amp; Boissons
                </h4>
                {REPERES_TARIFS.map((r) => (
                  <div
                    key={r.label}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#3E1C0A]/12 bg-[#F5F0E4] px-4 py-3.5"
                  >
                    <div>
                      <p className="font-display text-base font-extrabold text-[#3E1C0A]">
                        {r.label}
                      </p>
                      <p className="font-menu-serif text-sm text-[#3E1C0A]/80">
                        {r.detail}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-sm font-extrabold text-[#3E1C0A]">
                      {r.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-[#3E1C0A]/10 pt-4 text-xs italic text-[#3E1C0A]/70">
              Tarifs indicatifs boutique, susceptibles d&apos;évoluer selon les recettes du moment.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
