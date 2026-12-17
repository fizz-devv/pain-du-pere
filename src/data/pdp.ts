export const SITE_URL = "https://pain-du-pere.vercel.app";

export const PDP = {
  name: "Pain du Père",
  shortName: "PDP",
  fullTitle: "Pain du Père (PDP) — Maison mère du pain perdu à Lille",
  tagline: "Maison mère du pain perdu",
  motto: "VIVE LES CO(PAINS)",
  founder: "Antoine Tytgat",
  quote:
    "Je n'ai rien inventé, rien révolutionné, mais je veux proposer des plats généreux et simples, qui plaisent au plus grand nombre.",
  foodbikeQuote:
    "Mon foodbike, c'est comme un ex envahissant : il peut débarquer partout, sauf que lui, il fait plaisir !",
  rating: {
    value: "5,0",
    numericValue: 5.0,
    count: 323,
  },
  address: {
    street: "6 rue des Ponts de Comines",
    postalCode: "59800",
    city: "Lille",
    full: "6 rue des Ponts de Comines, 59800 Lille",
    landmark: "Entre la gare Lille-Flandres et la Grand'Place · Métro Rihour (L1) à ~4 min",
    lat: 50.63627,
    lng: 3.06634,
  },
  contact: {
    phoneBoutiqueDisplay: "03 65 67 72 23",
    phoneBoutiqueHref: "tel:+33365677223",
    phoneFoodbikeDisplay: "07 75 76 86 76",
    phoneFoodbikeHref: "tel:+33775768676",
    email: "paindupere@gmail.com",
    emailHref: "mailto:paindupere@gmail.com",
    privatisationMailto:
      "mailto:paindupere@gmail.com?subject=Demande%20de%20privatisation%20Foodbike%20%E2%80%94%20Pain%20du%20P%C3%A8re",
  },
  links: {
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Pain+du+p%C3%A8re+-+PDP+-+Pain+perdu+6+Rue+des+Ponts+de+Comines+59800+Lille",
    instagram: "https://www.instagram.com/paindupere/",
    instagramHandle: "@paindupere",
    deliveroo:
      "https://deliveroo.fr/fr/menu/lille/lille-centre-ville/pain-du-pere-square-du-ramponneau",
    sumupBookings: "https://www.sumupbookings.com/pdp-pain-du-pere",
  },
  hours: [
    { days: "Mardi – Jeudi", time: "10h00 – 18h30", open: true },
    { days: "Vendredi – Samedi", time: "10h00 – 21h00", open: true },
    { days: "Lundi & Dimanche", time: "Fermé", open: false },
  ],
  hoursShort: "Mar–Jeu 10h–18h30 · Ven–Sam 10h–21h",
  legal: {
    companyName: "SAS LES AVENTURIERS DU PAIN PERDU",
    capital: "12 000 €",
    president: "Antoine Tytgat",
    siren: "992 924 175",
    siret: "992 924 175 00019",
    rcs: "992 924 175 R.C.S. Lille Métropole",
    tva: "FR22992924175",
    naf: "56.10C — Restauration de type rapide",
    trademark: "PAIN DU PERE (INPI n° FR5149867, enregistrée le 22/05/2025)",
  },
} as const;

export const SALE_ITEMS = [
  {
    name: "Tatie Cabri",
    ingredients: "Chèvre, Miel, Truffe, Balsamique",
    image: "/images/plat-tatie-cabri.jpg",
    imageAlt: "Tatie Cabri — pain perdu salé au chèvre fondant, miel et balsamique à la truffe",
  },
  {
    name: "Oncle Welsh",
    ingredients: "Pain perdu à la bière, Moutarde, Jambon, Cheddar",
    supplement: "Supplément Œuf au plat",
    image: "/images/plat-oncle-welsh.jpg",
    imageAlt: "Oncle Welsh — pain perdu à la bière, moutarde, jambon et cheddar fondu",
  },
  {
    name: "Papa Poule",
    ingredients: "Ail et fines herbes, Champignons, Poulet pané maison*",
    image: "/images/plat-papa-poule.jpg",
    imageAlt: "Papa Poule — pain perdu salé au poulet pané maison, champignons et ail et fines herbes",
  },
  {
    name: "Burger du Père",
    ingredients:
      "Salade, Tomates, Cheddar, Cornichons, Oignons crispy, Steak haché 125 g*",
    sauces: "Poivre / BBQ miel / Mayo sriracha / Ketchup",
    supplement: "Supplément Bacon",
  },
] as const;

export const SUCREE_ITEMS = [
  {
    name: "Classique",
    ingredients:
      "Cassonade / Nutella / Chocolat noir / Cœur de Bueno / Caramel beurre salé / Beurre de cacahuète",
  },
  {
    name: "Mamie Cookie",
    ingredients: "Chocolat noir, Fleur de sel, Éclats de Cookie",
  },
  {
    name: "l'Île du Père",
    ingredients:
      "Crème anglaise, Nuage de lait, Éclats d'amandes, Caramel beurre salé",
  },
  {
    name: "Dulce de Pépé",
    ingredients: "Confiture de lait, Spéculoos, Bananes caramélisées",
  },
  {
    name: "Tio'Ramisu",
    ingredients: "Café, Mascarpone, Cacao",
  },
  {
    name: "Sœur Tatin",
    ingredients: "Pomme fondante caramélisée, Glace vanille",
  },
] as const;

export const SUCREE_GALLERY = [
  {
    src: "/images/brioche-chocolat-mms.jpg",
    alt: "Brioche perdue au chocolat et éclats gourmands sur planche en bois",
    caption: "Chocolat & éclats",
  },
  {
    src: "/images/brioche-kinder-bueno.jpg",
    alt: "Brioche perdue garnie de chocolat noisette et Kinder Bueno",
    caption: "Cœur de Bueno",
  },
  {
    src: "/images/brioche-oreo-nutella.jpg",
    alt: "Brioche perdue au Nutella et éclats d'Oreo",
    caption: "Nutella & éclats",
  },
  {
    src: "/images/brioche-miel-biscuits.jpg",
    alt: "Brioche perdue dorée au miel et éclats de biscuits",
    caption: "Caramélisée & biscuits",
  },
] as const;

export const SALADE_SIDE_ITEMS = [
  {
    name: "Cousin César",
    ingredients: "Poulet pané maison*, Parmesan, Croûtons perdus",
  },
  {
    name: "Tenders",
    ingredients: "3 pièces de poulet pané*",
    sauces: "Poivre / BBQ miel / Mayo sriracha / Ketchup",
  },
  {
    name: "Frites de patate douce",
    ingredients: "Croustillantes, à partager ou en accompagnement",
  },
  {
    name: "P'tite salade",
    ingredients: "Accompagnement frais de saison",
  },
  {
    name: "Soupe du moment",
    ingredients: "Ex. Soupe à l'oignon",
  },
] as const;

export const FORMULES_TARIFS = [
  {
    label: "La Classique",
    detail: "1 tranche salée + 1 boisson 50 cl",
    price: "17 €",
  },
  {
    label: "La Gourmande",
    detail: "1 pain perdu salé + accompagnement + 1 pain perdu sucré + boisson soft",
    price: "22 €",
  },
  {
    label: "Menu Enfant",
    detail: "1/2 tranche salée + 1/2 tranche sucrée + boisson soft",
    price: "12 €",
  },
] as const;

export const REPERES_TARIFS = [
  {
    label: "Pains perdus salés",
    detail: "Recettes salées à la carte",
    price: "12 € – 13 €",
  },
  {
    label: "Pains perdus sucrés à composer",
    detail: "1 tranche + base (et topping au choix)",
    price: "5 € – 7 €",
  },
  {
    label: "Soft 50 cl",
    detail: "Coca, Coca Zéro, Coca Cherry, Fuze Tea, Sprite, Fanta, Vittel, San Pellegrino",
    price: "3,50 €",
  },
  {
    label: "Applos — Thé froid grec",
    detail: "Thé froid grec des montagnes",
    price: "4,00 €",
  },
] as const;

export const PRESS_MENTIONS = [
  {
    media: "L'Essentiel Lille",
    date: "16 décembre 2025",
    title: "Ouverture de la boutique du 6 rue des Ponts de Comines",
    summary:
      "Portrait d'Antoine Tytgat, du foodbike de 2,75 m² lancé en juin 2025 à la première boutique lilloise dédiée au pain perdu salé et sucré.",
  },
  {
    media: "Lille Addict",
    date: "30 janvier 2026",
    title: "« Des chicons pour nos nichons »",
    summary:
      "Antoine invité aux côtés de 15 chefs lillois (dont Florent Ladeyn et Édouard Chouteau) pour la soirée caritative à Boxtown (Villeneuve-d'Ascq).",
  },
  {
    media: "Le Bonbon Lille",
    date: "8 juin 2026",
    title: "Nocturne gourmande de Waz'en Bouche",
    summary:
      "Présence de Pain du Père pour la 4e édition de la Nocturne gourmande sur le parvis des Halles de Wazemmes.",
  },
] as const;

export const SERVICES_LIST = [
  "Sur place (salle & terrasse extérieure)",
  "À emporter",
  "Service continu",
  "Wi-Fi gratuit",
  "Menu enfant",
  "Accès fauteuil roulant",
] as const;

export const PAYMENTS_LIST = [
  "Carte bancaire",
  "Espèces",
  "Chèque",
  "Swile",
  "Ticket Restaurant®",
  "Up Déjeuner",
  "Edenred",
  "Pluxee",
  "Bimpli",
] as const;
