import { NavLink } from "@/types";
import { categories } from "./categories";

export const navigationLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    href: "/categories",
    children: categories.map((c) => ({
      label: c.name,
      href: `/categories/${c.slug}`,
    })),
  },
  { label: "New Arrivals", href: "/new-arrivals" },
  {
    label: "Collections",
    href: "/collections",
    children: [
      { label: "The Carolina Edit", href: "/shop?collection=carolina-edit" },
      { label: "Home", href: "/categories/home" },
      { label: "Entertain", href: "/shop?collection=entertain" },
      { label: "Everyday", href: "/shop?collection=everyday" },
      { label: "Outdoor Living", href: "/categories/outdoor-living" },
      { label: "Travel", href: "/categories/travel" },
    ],
  },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Collections", href: "/collections" },
  ],
  collections: [
    { label: "Home", href: "/categories/home" },
    { label: "Kitchen & Dining", href: "/categories/kitchen-dining" },
    { label: "Outdoor Living", href: "/categories/outdoor-living" },
    { label: "Travel", href: "/categories/travel" },
    { label: "Gifts", href: "/categories/gifts" },
  ],
  customer: [
    { label: "Account", href: "/profile" },
    { label: "Track Order", href: "/track-order" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
