import Link from "next/link";
import { MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { PDP } from "@/data/pdp";

export function MobileStickyBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#3E1C0A]/20 bg-[#FBF8F1]/95 px-3 py-2 backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={PDP.contact.phoneBoutiqueHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#F5F0E4] py-2 text-xs font-bold text-[#3E1C0A] transition-colors active:bg-[#F6E59C]"
        >
          <Phone className="h-4 w-4 text-[#4AA7C2]" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={PDP.links.googleMaps}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#C6DDF0]/75 py-2 text-xs font-bold text-[#3E1C0A] transition-colors active:bg-[#C6DDF0]"
        >
          <MapPin className="h-4 w-4 text-[#3E1C0A]" aria-hidden="true" />
          <span>Google Maps</span>
        </a>
        <Link
          href="/la-carte"
          className="flex flex-col items-center justify-center gap-0.5 rounded-xl bg-[#3E1C0A] py-2 text-xs font-bold text-[#F6E59C] transition-colors active:opacity-90"
        >
          <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
          <span>La Carte</span>
        </Link>
      </div>
    </div>
  );
}
