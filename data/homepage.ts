import { Feature, HeroSlide, PromoBanner, EditorialCollection } from "@/types";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";
import { formatPrice } from "@/lib/format";

export const utilityBarMessage = `Complimentary shipping on orders ${formatPrice(FREE_SHIPPING_THRESHOLD)} and above`;

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    eyebrow: "Huntersville · Lake Norman",
    headline: "Rooms meant to be lived in.",
    description:
      "A considered catalog for contemporary Carolina living — home, table, outdoor days, and the quiet objects in between.",
    ctaText: "Shop the collection",
    ctaLink: "/shop",
    secondaryCtaText: "New arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const lifestylePaths: EditorialCollection[] = [
  {
    slug: "home",
    name: "Home",
    description: "Light, textile, and form.",
    image: "/lifestyle/home.jpg",
    href: "/categories/home",
  },
  {
    slug: "entertain",
    name: "Entertain",
    description: "The table, set without fuss.",
    image: "/lifestyle/entertain.jpg",
    href: "/shop?collection=entertain",
  },
  {
    slug: "everyday",
    name: "Everyday",
    description: "Pieces that stay in rotation.",
    image: "/lifestyle/everyday.jpg",
    href: "/shop?collection=everyday",
  },
  {
    slug: "outdoor",
    name: "Outdoor Living",
    description: "Porch light and weekend air.",
    image: "/lifestyle/outdoor.jpg",
    href: "/categories/outdoor-living",
  },
  {
    slug: "travel",
    name: "Travel",
    description: "Packed for a couple of nights.",
    image: "/lifestyle/travel.jpg",
    href: "/categories/travel",
  },
  {
    slug: "personal",
    name: "Personal",
    description: "The close of the day.",
    image: "/lifestyle/personal.jpg",
    href: "/categories/personal",
  },
  {
    slug: "workspace",
    name: "Workspace",
    description: "A desk that does not look temporary.",
    image: "/lifestyle/workspace.jpg",
    href: "/categories/workspace",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free shipping over $100",
    description: "Standard delivery in 3–5 business days.",
  },
  {
    id: "2",
    icon: "rotate",
    title: "30-day returns",
    description: "Unused items, original packaging.",
  },
  {
    id: "3",
    icon: "star",
    title: "Chosen, not crowded",
    description: "A smaller catalog, meant to last.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "lake-cotton-towels",
  "copper-tea-kettle",
  "piedmont-sunglasses",
] as const;

export const homepageFeaturedSlugs = [
  "olive-glaze-floor-vase",
  "celadon-serving-dish",
  "canvas-weekender",
  "tripod-floor-lamp",
  "knit-throw-blanket",
  "walnut-cutting-board",
  "white-oxford-shirt",
  "everyday-mug-pair",
] as const;

export const homepageNewArrivalSlugs = [
  "pair-of-bud-vases",
  "walnut-wall-clock",
  "espresso-cup-pair",
  "enamel-watering-can",
  "white-oxford-shirt",
  "weekly-planner",
  "analog-alarm-clock",
  "wicker-picnic-basket",
] as const;

export const homepageBestsellerSlugs = [
  "lake-cotton-towels",
  "celadon-serving-dish",
  "canvas-weekender",
  "everyday-mug-pair",
  "knit-throw-blanket",
  "copper-tea-kettle",
  "insulated-travel-tumbler",
  "seagrass-storage-basket",
] as const;

export const carolinaEdit = {
  title: "The Carolina Edit",
  eyebrow: "A seasonal gathering",
  description:
    "Olive glaze, a knit throw, a weekender by the door — pieces that feel at home in a contemporary house near the lake, without borrowing anyone else’s nostalgia.",
  ctaText: "Shop the edit",
  ctaLink: "/shop?collection=carolina-edit",
  image: "/banners/carolina-edit.jpg",
  productSlugs: [
    "knit-throw-blanket",
    "olive-glaze-floor-vase",
    "celadon-serving-dish",
    "canvas-weekender",
  ] as const,
};

export const editorialStory = {
  eyebrow: "At the table",
  title: "Set for Saturday, ready for Tuesday.",
  description:
    "A celadon dish, a walnut board, a pair of glasses that do not wait for a special occasion. Entertaining, here, is just the house being used.",
  ctaText: "Shop kitchen & dining",
  ctaLink: "/categories/kitchen-dining",
  image: "/banners/editorial.jpg",
  secondaryImage: "/banners/editorial-2.jpg",
  featuredSlug: "celadon-serving-dish",
  productSlugs: ["celadon-serving-dish", "walnut-cutting-board", "stemmed-wine-glasses"] as const,
};

export const homeEntertaining = {
  eyebrow: "Home & entertaining",
  title: "The kitchen stays in the conversation.",
  description:
    "Plates, trays, candles, and the small tools that make hosting feel like an extension of the week — not a production.",
  ctaText: "Shop for the table",
  ctaLink: "/shop?collection=entertain",
  image: "/banners/entertaining.jpg",
  productSlugs: [
    "stemmed-wine-glasses",
    "acacia-serving-tray",
    "soy-pillar-candle",
    "serving-bowl",
  ] as const,
};

export const outdoorWeekend = {
  eyebrow: "Outdoor / weekend",
  title: "Evenings that move outside.",
  description:
    "A hammock, a lantern, a blanket that folds into the bag. Weekend living, without the costume of a sporting-goods aisle.",
  ctaText: "Shop outdoor living",
  ctaLink: "/categories/outdoor-living",
  image: "/banners/outdoor.jpg",
  productSlugs: [
    "picnic-blanket",
    "patio-hammock",
    "enamel-watering-can",
    "outdoor-lantern",
  ] as const,
};

export const secondaryBanner = {
  eyebrow: "Travel",
  title: "Leave for two nights. Pack like you mean to return.",
  description: "A canvas weekender, a leather messenger, a tumbler that actually seals.",
  ctaText: "Shop travel",
  ctaLink: "/categories/travel",
  image: "/banners/secondary.jpg",
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: `Free shipping on orders ${formatPrice(FREE_SHIPPING_THRESHOLD)}+`,
  description: "Standard delivery in 3–5 business days, on us when you spend one hundred or more.",
  buttonText: "Shop all",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const aboutSection = {
  title: "Chosen for the way a house actually runs.",
  description:
    "PAI ENTERPRISES LLC gathers useful, well-made products for contemporary everyday living — home, table, outdoor days, travel, and the small personal objects that close the day. We are based in Huntersville, North Carolina, and we buy the way we would furnish a house: slowly, and with a preference for things that stay in use.",
  checklist: [
    "A considered catalog, not a marketplace of everything",
    "Home, kitchen, outdoor living, travel, and everyday essentials",
    "Materials and forms that sit comfortably in a modern house",
    "Selected in Huntersville for households across the country",
  ],
  buttonText: "Our approach",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const philosophy = {
  eyebrow: "Brand",
  title: "Less novelty. More use.",
  description:
    "We are not interested in filling a cart. We are interested in the mug that stays on the counter, the lamp that makes a chair worth sitting in, and the bag you actually take for the weekend. PAI ENTERPRISES LLC exists to make that kind of shopping possible — thoughtfully selected products for contemporary everyday living.",
};

export const featuredCollection = {
  title: "In the house now",
  description: "A few pieces we keep coming back to — lighting, table, textile, and the bag by the door.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen-dining" },
  { label: "Outdoor", slug: "outdoor-living" },
  { label: "Travel", slug: "travel" },
];

export const newsletter = {
  title: "Notes from the shop.",
  description: "New pieces and quiet seasonal notes, sent only now and then.",
  placeholder: "Your email",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
