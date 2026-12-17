import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PDP } from "@/data/pdp";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales de Pain du Père (SAS LES AVENTURIERS DU PAIN PERDU), 6 rue des Ponts de Comines, 59800 Lille.",
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function MentionsLegalesPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#3E1C0A]/75 hover:text-[#3E1C0A]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Retour à l&apos;accueil
      </Link>

      <h1 className="mt-5 font-display text-3xl font-extrabold text-[#3E1C0A] sm:text-4xl">
        Mentions légales
      </h1>

      <div className="mt-8 space-y-6 rounded-3xl border border-[#3E1C0A]/15 bg-[#FBF8F1] p-6 text-sm leading-relaxed text-[#3E1C0A]/90 sm:p-8">
        <div>
          <h2 className="font-display text-lg font-extrabold text-[#3E1C0A]">
            Éditeur du site
          </h2>
          <dl className="mt-3 grid gap-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                Enseigne
              </dt>
              <dd className="font-semibold">{PDP.name} ({PDP.shortName})</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                Raison sociale
              </dt>
              <dd className="font-semibold">{PDP.legal.companyName}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                Capital social
              </dt>
              <dd>{PDP.legal.capital}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                Dirigeant (Président)
              </dt>
              <dd>{PDP.legal.president}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                SIREN / SIRET
              </dt>
              <dd>
                SIREN {PDP.legal.siren} · SIRET {PDP.legal.siret}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                RCS &amp; TVA intracommunautaire
              </dt>
              <dd>
                {PDP.legal.rcs} · TVA {PDP.legal.tva}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                Code NAF
              </dt>
              <dd>{PDP.legal.naf}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider text-[#3E1C0A]/60">
                Adresse du siège &amp; boutique
              </dt>
              <dd>{PDP.address.full}</dd>
            </div>
          </dl>
        </div>

        <div className="border-t border-[#3E1C0A]/12 pt-5">
          <h2 className="font-display text-lg font-extrabold text-[#3E1C0A]">
            Contact
          </h2>
          <p className="mt-2">
            E-mail :{" "}
            <a
              href={PDP.contact.emailHref}
              className="font-semibold underline decoration-[#4AA7C2] underline-offset-4"
            >
              {PDP.contact.email}
            </a>{" "}
            · Téléphone boutique :{" "}
            <a
              href={PDP.contact.phoneBoutiqueHref}
              className="font-semibold underline decoration-[#4AA7C2] underline-offset-4"
            >
              {PDP.contact.phoneBoutiqueDisplay}
            </a>
          </p>
        </div>

        <div className="border-t border-[#3E1C0A]/12 pt-5">
          <h2 className="font-display text-lg font-extrabold text-[#3E1C0A]">
            Propriété intellectuelle
          </h2>
          <p className="mt-2">
            Marque déposée auprès de l&apos;INPI :{" "}
            <strong>{PDP.legal.trademark}</strong>. Tous les textes, visuels et
            photographies présentés sur ce site restent la propriété exclusive
            de leurs titulaires respectifs.
          </p>
        </div>

        <div className="border-t border-[#3E1C0A]/12 pt-5">
          <h2 className="font-display text-lg font-extrabold text-[#3E1C0A]">
            Données personnelles
          </h2>
          <p className="mt-2">
            Ce site vitrine ne collecte aucune donnée personnelle via des
            cookies publicitaires ou formulaires de suivi. Les échanges par
            e-mail ou téléphone sont utilisés uniquement pour répondre à vos
            demandes.
          </p>
        </div>
      </div>
    </section>
  );
}
