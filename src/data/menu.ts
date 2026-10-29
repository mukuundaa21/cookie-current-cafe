/**
 * Menu data — edit this file to update the /menu page.
 * Replace the placeholder items with your real menu.
 */
export type MenuItem = {
  name: string;
  description: string;
  price: string;
};

export type MenuCategory = {
  title: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = [
  {
    title: "Coffee",
    items: [
      {
        name: "Espresso",
        description: "Double shot, rich crema, locally roasted beans.",
        price: "₹120",
      },
      {
        name: "Cappuccino",
        description: "Velvety steamed milk with a dusting of cocoa.",
        price: "₹180",
      },
      {
        name: "Café Latte",
        description: "Smooth and mellow, made on your choice of milk.",
        price: "₹190",
      },
      {
        name: "Flat White",
        description: "Strong, silky and short — for purists.",
        price: "₹200",
      },
      {
        name: "Cold Brew",
        description: "Steeped 18 hours, served over ice.",
        price: "₹220",
      },
      {
        name: "Filter Coffee",
        description: "Traditional South Indian style, frothy and strong.",
        price: "₹100",
      },
    ],
  },
  {
    title: "Cold drinks",
    items: [
      {
        name: "Iced Lemon Tea",
        description: "House-brewed black tea with fresh lemon.",
        price: "₹140",
      },
      {
        name: "Mango Lassi",
        description: "Thick, creamy and made with real pulp.",
        price: "₹160",
      },
      {
        name: "Sparkling Lime Soda",
        description: "Fresh lime, a hint of mint, plenty of fizz.",
        price: "₹120",
      },
      {
        name: "Hot Chocolate",
        description: "Dark couverture melted into steamed milk.",
        price: "₹180",
      },
    ],
  },
  {
    title: "Bakes",
    items: [
      {
        name: "Butter Croissant",
        description: "Flaky, layered and baked fresh each morning.",
        price: "₹150",
      },
      {
        name: "Choco Chip Cookie",
        description: "Crisp edges, gooey centre, big chocolate chunks.",
        price: "₹90",
      },
      {
        name: "Banana Bread",
        description: "Toasted, with a spread of salted butter.",
        price: "₹130",
      },
      {
        name: "Blueberry Muffin",
        description: "Bursting with berries, golden domed top.",
        price: "₹140",
      },
      {
        name: "Cinnamon Roll",
        description: "Swirled with cinnamon sugar and cream cheese glaze.",
        price: "₹160",
      },
    ],
  },
  {
    title: "Bites",
    items: [
      {
        name: "Masala Toastie",
        description: "Spiced potato, chutney and melted cheese on sourdough.",
        price: "₹180",
      },
      {
        name: "Avocado Sourdough",
        description: "Smashed avocado, chili flakes, lemon and feta.",
        price: "₹280",
      },
      {
        name: "Chicken Puff",
        description: "Flaky pastry filled with herbed chicken.",
        price: "₹110",
      },
      {
        name: "Veg Puff",
        description: "Buttery pastry with a spiced vegetable filling.",
        price: "₹90",
      },
      {
        name: "Bowl of Seasonal Fruit",
        description: "Fresh-cut fruit with a squeeze of lime.",
        price: "₹150",
      },
    ],
  },
];
