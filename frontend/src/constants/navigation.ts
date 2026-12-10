import { FragranceQuickItem, NavItem } from "@/types/navigation";

export const MARQUEE_TEXT = "FOR EVERY VISION OF YOU";

export const WELCOME_PROMO = {
  code: "MIDROSE10",
  discountLabel: "10% OFF YOUR FIRST RITUAL",
  storyLabel: "MIDNIGHT COAST × ROSE VEIL",
  delayMs: 3000,
} as const;

export const LEFT_NAV_ITEMS: NavItem[] = [
  {
    label: "All Collections",
    href: "/collections",
    children: [
      {
        label: "Signature Extraits",
        href: "/collections?category=signature-extraits",
        description: "Featuring Midnight Coast & Rose Veil in pure extrait strength.",
        tag: "Core Line",
      },
      {
        label: "Nocturne Reserve",
        href: "/collections?category=nocturne-reserve",
        description: "Deep amber, smoked oud, and velvet night accords.",
        tag: "Limited",
      },
      {
        label: "Atelier Editions",
        href: "/collections?category=atelier-editions",
        description: "Small-batch seasonal compositions numbered by hand.",
      },
      {
        label: "Discovery Coffrets",
        href: "/collections?category=discovery-sets",
        description: "Curated 5ml flacons crafted to experience every vision.",
      },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
  },
  {
    label: "Blog",
    href: "/blog",
  },
];

export const QUICK_SEARCH_FRAGRANCES: FragranceQuickItem[] = [
  {
    id: "noere-midnight-coast-01",
    name: "Midnight Coast",
    concentration: "Extrait de Parfum",
    notes: "Sea Salt Mist, Black Bergamot, Driftwood, Dark Ambergris",
    price: 185,
    volume: "50 ml",
    href: "/collections?scent=midnight-coast",
  },
  {
    id: "noere-rose-veil-02",
    name: "Rose Veil",
    concentration: "Extrait de Parfum · Women",
    notes: "Damask Rose, Pink Pepper, Velvet Orris, White Musk",
    price: 190,
    volume: "50 ml",
    href: "/collections?scent=rose-veil",
  },
  {
    id: "noere-solstice-03",
    name: "Solstice Glass",
    concentration: "Eau de Parfum",
    notes: "Bergamot Peel, Neroli Mist, Cedarwood",
    price: 160,
    volume: "50 ml",
    href: "/collections?scent=solstice-glass",
  },
  {
    id: "noere-santal-04",
    name: "Santal Rêve",
    concentration: "Extrait de Parfum",
    notes: "Cardamom, Orris Butter, Mysore Sandalwood",
    price: 210,
    volume: "50 ml",
    href: "/collections?scent=santal-reve",
  },
];
