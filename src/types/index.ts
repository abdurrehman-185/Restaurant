export type MenuCategory =
  | "Starters"
  | "Burgers"
  | "Pizza"
  | "Pasta"
  | "Rice Bowls"
  | "Grills"
  | "Desserts"
  | "Drinks"
  | "Kids";

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  image: string;
  tags: string[];
  isPopular: boolean;
  isNew: boolean;
  isVegetarian: boolean;
  isVegan: boolean;
  spiceLevel: 0 | 1 | 2 | 3;
  calories: number;
  customization: {
    sizes: { name: string; priceDelta: number }[];
    spiceLevels: string[];
    extras: { name: string; price: number }[];
    removableIngredients: string[];
  };
};

export type Location = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  orderLink: string;
  directionsLink: string;
  amenities: string[];
  openNow: boolean;
};

export type Offer = {
  id: string;
  title: string;
  category: string;
  description: string;
  code: string;
  expiry: string;
  terms: string;
  discountLabel: string;
};

export type CartCustomization = {
  size?: string;
  spice?: string;
  extras?: string[];
  removed?: string[];
  instructions?: string;
};

export type CartItem = {
  cartId: string;
  menuItemId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  customization: CartCustomization;
};

export type StoredRecord = Record<string, unknown> & {
  id: string;
  createdAt: string;
};
