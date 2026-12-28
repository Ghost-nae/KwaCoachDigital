export type MenuCategory =
  | "Signature"
  | "Ribs & grill"
  | "Traditional"
  | "Sides";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: MenuCategory;
  pap: "included" | "optional" | "not-configured";
  papPriceCents?: number;
  estimatedPrice?: boolean;
};

export const menu: MenuItem[] = [
  { id: "full-dolo", name: "Full Dolo", description: "Kwa Coach signature favourite.", priceCents: 10000, category: "Signature", pap: "optional", papPriceCents: 1000 },
  { id: "half-dolo", name: "Half Dolo", description: "Half portion, pap included.", priceCents: 5000, category: "Signature", pap: "included" },
  { id: "head", name: "Head", description: "A kasi favourite.", priceCents: 20000, category: "Signature", pap: "optional", papPriceCents: 1000 },
  { id: "beef-ribs", name: "Beef Ribs", description: "Grilled beef ribs.", priceCents: 11000, category: "Ribs & grill", pap: "optional", papPriceCents: 1000 },
  { id: "pork-ribs", name: "Pork Ribs", description: "Grilled pork ribs.", priceCents: 10000, category: "Ribs & grill", pap: "optional", papPriceCents: 1000 },
  { id: "steak", name: "Steak", description: "Grilled steak.", priceCents: 5500, category: "Ribs & grill", pap: "not-configured" },
  { id: "pork-chops", name: "Pork Chops", description: "Grilled pork chops.", priceCents: 5000, category: "Ribs & grill", pap: "not-configured" },
  { id: "belly", name: "Belly", description: "Pork belly.", priceCents: 7000, category: "Ribs & grill", pap: "not-configured" },
  { id: "liver", name: "Liver", description: "Traditional favourite.", priceCents: 4500, category: "Traditional", pap: "not-configured" },
  { id: "heart", name: "Heart", description: "Traditional favourite.", priceCents: 4500, category: "Traditional", pap: "not-configured" },
  { id: "liver-heart-combo", name: "Liver & Heart Combo", description: "Includes one pap.", priceCents: 8000, category: "Traditional", pap: "included" },
  { id: "wors", name: "Wors", description: "Grilled wors.", priceCents: 5000, category: "Ribs & grill", pap: "not-configured" },
  { id: "achaar", name: "Achaar", description: "Optional side.", priceCents: 650, category: "Sides", pap: "not-configured", estimatedPrice: true },
  { id: "chilli-beans", name: "Chilli Beans", description: "Optional side.", priceCents: 650, category: "Sides", pap: "not-configured", estimatedPrice: true },
];

export const formatZar = (cents: number) =>
  new Intl.NumberFormat("en-ZA", { style: "currency", currency: "ZAR", maximumFractionDigits: 2 }).format(cents / 100);
