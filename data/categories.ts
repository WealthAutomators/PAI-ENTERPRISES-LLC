import { Category } from "@/types";
import { products } from "./products";

function count(slug: string) {
  return products.filter((p) => p.categorySlug === slug).length;
}

export const categories: Category[] = [
  {
    id: "1",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, and quiet objects for rooms that stay in use.",
    productCount: count("home"),
  },
  {
    id: "2",
    slug: "kitchen-dining",
    name: "Kitchen & Dining",
    image: "/categories/kitchen-dining.jpg",
    description: "Tableware, tools, and pieces for cooking and hosting.",
    productCount: count("kitchen-dining"),
  },
  {
    id: "3",
    slug: "outdoor-living",
    name: "Outdoor Living",
    image: "/categories/outdoor-living.jpg",
    description: "Porch, patio, and weekend pieces for unhurried time outside.",
    productCount: count("outdoor-living"),
  },
  {
    id: "4",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Bags and small kits packed for a couple of nights away.",
    productCount: count("travel"),
  },
  {
    id: "5",
    slug: "apparel",
    name: "Apparel",
    image: "/categories/apparel.jpg",
    description: "Easy layers and everyday clothing with a clean, lasting shape.",
    productCount: count("apparel"),
  },
  {
    id: "6",
    slug: "accessories",
    name: "Accessories",
    image: "/categories/accessories.jpg",
    description: "Wallets, watches, and the small things you actually carry.",
    productCount: count("accessories"),
  },
  {
    id: "7",
    slug: "personal",
    name: "Personal",
    image: "/categories/personal.jpg",
    description: "Bath, scent, and small personal objects for the daily close.",
    productCount: count("personal"),
  },
  {
    id: "8",
    slug: "workspace",
    name: "Workspace",
    image: "/categories/workspace.jpg",
    description: "Desk light, paper, and tools for a home office that does not look temporary.",
    productCount: count("workspace"),
  },
  {
    id: "9",
    slug: "fitness-wellness",
    name: "Fitness & Wellness",
    image: "/categories/fitness-wellness.jpg",
    description: "Mats, bottles, and recovery pieces for a home practice.",
    productCount: count("fitness-wellness"),
  },
  {
    id: "10",
    slug: "technology",
    name: "Technology",
    image: "/categories/technology.jpg",
    description: "A short list of useful devices that sit comfortably in a living room.",
    productCount: count("technology"),
  },
  {
    id: "11",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Ready-to-give pieces that feel considered rather than ceremonial.",
    productCount: count("gifts"),
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
