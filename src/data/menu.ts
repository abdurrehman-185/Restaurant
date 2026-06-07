import type { MenuCategory, MenuItem } from "@/types";

export const menuCategories: MenuCategory[] = [
  "Starters",
  "Burgers",
  "Pizza",
  "Pasta",
  "Rice Bowls",
  "Grills",
  "Desserts",
  "Drinks",
  "Kids",
];

const images: Record<MenuCategory, string> = {
  Starters: "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=900&q=80",
  Burgers: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
  Pizza: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
  Pasta: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "Rice Bowls": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  Grills: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
  Desserts: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  Drinks: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
  Kids: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80",
};

const names: Record<MenuCategory, string[]> = {
  Starters: ["Crispy Street Fries", "Golden Hummus Plate", "Loaded Nacho Bites", "Garden Crunch Salad", "Firecracker Cauliflower"],
  Burgers: ["Classic Smash Burger", "Green Garden Burger", "Spicy Crunch Chicken", "Mushroom Melt Burger", "Double Mood Burger"],
  Pizza: ["Margherita Glow", "Pepperoni Spark", "Garden Patch Pizza", "BBQ Chicken Slice", "Four Cheese Cloud"],
  Pasta: ["Creamy Alfredo Twirls", "Tomato Basil Penne", "Spicy Arrabbiata", "Garlic Mushroom Pasta", "Chicken Pesto Rigatoni"],
  "Rice Bowls": ["Teriyaki Veg Bowl", "Spicy Chicken Bowl", "Mediterranean Grain Bowl", "Crispy Tofu Bowl", "Steak Fajita Rice"],
  Grills: ["Lemon Herb Chicken", "Charred Veg Skewers", "Smoky BBQ Plate", "Grilled Steak Tips", "Peri Peri Chicken"],
  Desserts: ["Warm Brownie Cup", "Birthday Cookie Stack", "Vanilla Berry Cup", "Caramel Churro Bites", "Mini Cheesecake Jar"],
  Drinks: ["House Lemonade", "Mint Cooler", "Berry Iced Tea", "Cold Brew Float", "Sparkling Citrus"],
  Kids: ["Mini Burger Box", "Cheesy Pizza Slice", "Pasta Smile Bowl", "Chicken Tender Pack", "Fruit Cup Snack"],
};

const descriptions: Record<MenuCategory, string> = {
  Starters: "Snackable, shareable, and made to wake up the table.",
  Burgers: "Juicy, stacked, and built for serious cravings.",
  Pizza: "Hand-stretched flavor with crisp edges and melty goodness.",
  Pasta: "Comforting bowls tossed with bright sauces and fresh toppings.",
  "Rice Bowls": "Balanced bowls with grains, veggies, sauces, and protein.",
  Grills: "Flame-kissed plates with bold seasoning and fresh sides.",
  Desserts: "Sweet finishes for dine-in, pickup, or celebration orders.",
  Drinks: "Refreshing sips that pair with every kind of meal.",
  Kids: "Smaller portions with familiar flavors and easy smiles.",
};

const basePrice: Record<MenuCategory, number> = {
  Starters: 6.5,
  Burgers: 11.5,
  Pizza: 12.5,
  Pasta: 13,
  "Rice Bowls": 12,
  Grills: 15.5,
  Desserts: 5.5,
  Drinks: 3.5,
  Kids: 6.25,
};

function item(category: MenuCategory, name: string, index: number): MenuItem {
  const globalIndex = menuCategories.indexOf(category) * 5 + index;
  const isVegetarian = ["Starters", "Pizza", "Pasta", "Rice Bowls", "Desserts", "Drinks", "Kids"].includes(category) && index % 2 === 0;
  const isVegan = ["Starters", "Rice Bowls", "Drinks"].includes(category) && index % 3 === 0;
  const isPopular = globalIndex % 4 === 0 || index === 1;
  const isNew = globalIndex % 7 === 0;
  const spiceLevel = (globalIndex % 4) as 0 | 1 | 2 | 3;
  const tags = [
    isPopular ? "Popular" : "",
    isNew ? "New" : "",
    isVegetarian ? "Vegetarian" : "",
    isVegan ? "Vegan" : "",
    spiceLevel > 1 ? "Spicy" : "",
  ].filter(Boolean);

  return {
    id: `${category.toLowerCase().replaceAll(" ", "-")}-${index + 1}`,
    name,
    category,
    description: `${descriptions[category]} ${name} is a flexible demo item for any restaurant concept.`,
    price: Number((basePrice[category] + index * 1.35).toFixed(2)),
    image: images[category],
    tags,
    isPopular,
    isNew,
    isVegetarian,
    isVegan,
    spiceLevel,
    calories: 180 + globalIndex * 18,
    customization: {
      sizes: [
        { name: "Regular", priceDelta: 0 },
        { name: "Large", priceDelta: category === "Drinks" ? 1.25 : 3 },
        { name: "Shareable", priceDelta: category === "Desserts" ? 4 : 6 },
      ],
      spiceLevels: ["Mild", "Medium", "Hot", "Extra hot"],
      extras: [
        { name: "Extra sauce", price: 0.75 },
        { name: "Cheese", price: 1.25 },
        { name: "Avocado", price: 1.75 },
        { name: "Protein boost", price: 3.5 },
      ],
      removableIngredients: ["Onion", "Tomato", "Pickles", "Herbs", "Sauce"],
    },
  };
}

export const menuItems: MenuItem[] = menuCategories.flatMap((category) =>
  names[category].map((name, index) => item(category, name, index)),
);

export const bestSellers = menuItems.filter((item) => item.isPopular).slice(0, 6);
