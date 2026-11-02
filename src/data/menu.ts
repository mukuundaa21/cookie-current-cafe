/**
 * Menu data — edit this file to update the /menu page.
 * Prices are shown exactly as written here.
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
    title: "Soups",
    items: [
      {
        name: "Veg Clear Soup",
        description: "A light, clear broth simmered with fresh vegetables and herbs.",
        price: "₹149",
      },
      {
        name: "Hot & Sour Soup",
        description: "A perfect balance of spicy and tangy in every spoonful.",
        price: "₹159",
      },
      {
        name: "Manchow Soup",
        description: "Rich, dark broth topped with crispy fried noodles.",
        price: "₹159",
      },
      {
        name: "Lemon Coriander Soup",
        description: "Light and zesty, infused with lemon and fresh coriander.",
        price: "₹159",
      },
    ],
  },
  {
    title: "Starters – Potato",
    items: [
      {
        name: "Chilli Garlic Potato",
        description: "Crispy potato tossed in a fiery chilli-garlic sauce.",
        price: "₹199",
      },
      {
        name: "Honey Chilli Potato",
        description: "Golden fries glazed in honey and chilli, topped with sesame.",
        price: "₹209",
      },
    ],
  },
  {
    title: "Starters – Gobi",
    items: [
      {
        name: "Chilli Gobi",
        description: "Crisp cauliflower florets in a bold chilli-garlic sauce.",
        price: "₹199",
      },
      {
        name: "Crispy Fried Gobi",
        description: "Golden-fried cauliflower in a light, crunchy batter.",
        price: "₹199",
      },
      {
        name: "Gobi Manchurian",
        description: "Cauliflower tossed in tangy Manchurian sauce.",
        price: "₹199",
      },
      {
        name: "Gobi Schezwan",
        description: "Cauliflower wok-tossed in fiery schezwan sauce.",
        price: "₹209",
      },
    ],
  },
  {
    title: "Starters – Paneer",
    items: [
      {
        name: "Chilli Garlic Paneer",
        description: "Succulent paneer cubes in a fiery garlic-chilli sauce.",
        price: "₹229",
      },
      {
        name: "Paneer Manchurian",
        description: "Soft paneer in rich, tangy Manchurian sauce.",
        price: "₹229",
      },
      {
        name: "Honey Chilli Paneer",
        description: "Paneer glazed in honey chilli with a sesame finish.",
        price: "₹239",
      },
      {
        name: "Dragon Paneer",
        description: "Paneer tossed in a bold, fiery dragon sauce.",
        price: "₹239",
      },
    ],
  },
  {
    title: "Starters – Babycorn",
    items: [
      {
        name: "Chilli Babycorn",
        description: "Golden babycorn tossed in spicy chilli-garlic sauce.",
        price: "₹199",
      },
      {
        name: "Babycorn Manchurian",
        description: "Crisp babycorn in rich, tangy Manchurian sauce.",
        price: "₹199",
      },
      {
        name: "Honey Chilli Babycorn",
        description: "Babycorn glazed in honey chilli — sweet meets heat.",
        price: "₹199",
      },
      {
        name: "Dragon Babycorn",
        description: "Babycorn in a bold, fiery dragon sauce.",
        price: "₹199",
      },
      {
        name: "Chilli Pepper Babycorn",
        description: "Babycorn tossed with cracked pepper and chillies.",
        price: "₹199",
      },
    ],
  },
  {
    title: "Starters – Mushroom",
    items: [
      {
        name: "Chilli Mushroom",
        description: "Fresh mushrooms in spicy chilli-garlic sauce.",
        price: "₹209",
      },
      {
        name: "Dragon Mushroom",
        description: "Mushrooms in a fiery dragon sauce — for spice lovers.",
        price: "₹209",
      },
      {
        name: "Crispy Fried Mushroom",
        description: "Mushrooms in a light crispy batter, fried golden.",
        price: "₹209",
      },
      {
        name: "Honey Chilli Mushroom",
        description: "Mushrooms in a honey glaze with a chilli kick.",
        price: "₹209",
      },
      {
        name: "Butter Garlic Mushroom",
        description: "Mushrooms sautéed in creamy butter with aromatic garlic.",
        price: "₹229",
      },
    ],
  },
  {
    title: "Momos",
    items: [
      {
        name: "Veg Momo – Steamed",
        description: "Soft dumplings steamed to perfection, with savoury filling.",
        price: "₹189",
      },
      {
        name: "Veg Momo – Fried",
        description: "Bite-sized dumplings fried to golden, crunchy perfection.",
        price: "₹199",
      },
      {
        name: "Paneer Momo – Steamed",
        description: "Steamed dumplings stuffed with soft, spiced paneer.",
        price: "₹199",
      },
      {
        name: "Paneer Momo – Fried",
        description: "Paneer-filled dumplings fried to a golden crisp.",
        price: "₹209",
      },
      {
        name: "Schezwan Veg Momo – Fried",
        description: "Fried veg momos tossed in bold schezwan sauce.",
        price: "₹209",
      },
      {
        name: "Schezwan Paneer Momo – Fried",
        description: "Fried paneer momos tossed in fiery schezwan sauce.",
        price: "₹209",
      },
    ],
  },
  {
    title: "Chop Suey",
    items: [
      {
        name: "Chinese Chop Suey",
        description: "Crispy noodles topped with vegetables in a flavourful sauce.",
        price: "₹299",
      },
      {
        name: "Dragon Chop Suey",
        description: "Crispy noodles under a fiery, tangy vegetable sauce.",
        price: "₹299",
      },
    ],
  },
  {
    title: "Sizzlers",
    items: [
      {
        name: "Chinese Sizzlers",
        description: "Served smoking hot on a sizzling plate with sides.",
        price: "₹299",
      },
    ],
  },
  {
    title: "Rice",
    items: [
      {
        name: "Veg Fried Rice",
        description: "Wok-tossed with fresh vegetables and savoury sauces.",
        price: "₹199",
      },
      {
        name: "Schezwan Fried Rice",
        description: "Stir-fried with vegetables and bold schezwan sauce.",
        price: "₹199",
      },
      {
        name: "Paneer Fried Rice",
        description: "Soft paneer cubes stir-fried with vegetables and spices.",
        price: "₹219",
      },
      {
        name: "Mushroom Fried Rice",
        description: "Wok-tossed with fresh mushrooms and crunchy vegetables.",
        price: "₹209",
      },
      {
        name: "Bamboo Shoots Fried Rice",
        description: "Stir-fried with tender bamboo shoots and fresh vegetables.",
        price: "₹229",
      },
      {
        name: "Chilli Garlic Fried Rice",
        description: "Wok-tossed with vegetables, garlic and a chilli kick.",
        price: "₹199",
      },
    ],
  },
  {
    title: "Noodles",
    items: [
      {
        name: "Veg Noodles",
        description: "Stir-fried with fresh vegetables and a blend of sauces.",
        price: "₹199",
      },
      {
        name: "Hakka Noodles",
        description: "Wok-tossed with crunchy vegetables and aromatic spices.",
        price: "₹209",
      },
      {
        name: "Chilli Garlic Noodles",
        description: "Wok-tossed with bold garlic and fiery chillies.",
        price: "₹199",
      },
      {
        name: "Mushroom Noodles",
        description: "Stir-fried with fresh mushrooms and flavourful sauces.",
        price: "₹209",
      },
      {
        name: "Schezwan Noodles",
        description: "Wok-tossed with vegetables and bold schezwan sauce.",
        price: "₹199",
      },
      {
        name: "Paneer Noodles",
        description: "Noodles tossed with soft paneer and fresh vegetables.",
        price: "₹229",
      },
    ],
  },
  {
    title: "Combos",
    items: [
      {
        name: "Chinese Bowl",
        description:
          "One rice or noodle with a gravy. Rice: Veg Fried, Hakka, Chilli Garlic, Schezwan. Noodles: Veg, Hakka, Chilli Garlic, Schezwan. Gravy: Gobi, Mushroom, Babycorn, Veg Ball.",
        price: "₹239",
      },
      {
        name: "Chinese Combo",
        description:
          "Rice or noodles with a gravy. Rice/noodles: Veg Fried, Hakka, Chilli Garlic, Schezwan. Gravy: Gobi, Mushroom, Babycorn, Veg Ball.",
        price: "₹299",
      },
    ],
  },
  {
    title: "Burgers",
    items: [
      {
        name: "Veg Burger",
        description: "Toasted bun with a seasoned veggie patty and tangy sauces.",
        price: "₹129",
      },
      {
        name: "Paneer Burger",
        description: "A soft bun packed with spiced paneer patty and crisp veggies.",
        price: "₹139",
      },
      {
        name: "Cheese Veg Burger",
        description: "Veggie patty topped with creamy cheese and fresh veggies.",
        price: "₹139",
      },
      {
        name: "Aloo Tikki Burger",
        description: "Crispy golden aloo tikki with fresh veggies in a soft bun.",
        price: "₹129",
      },
      {
        name: "Mexican Burger",
        description: "Tangy salsa and a kick of spice in every bite.",
        price: "₹129",
      },
    ],
  },
  {
    title: "Sandwich",
    items: [
      {
        name: "Veg Cheese Sandwich",
        description: "Fresh veggies and melted cheese in toasted bread.",
        price: "₹149",
      },
      {
        name: "Cheese Corn Sandwich",
        description: "Creamy cheese and sweet corn, toasted golden.",
        price: "₹149",
      },
      {
        name: "Paneer Sandwich",
        description: "Spiced grilled paneer with fresh veggies and tangy sauces.",
        price: "₹149",
      },
      {
        name: "Thandoori Paneer Sandwich",
        description: "Thandoori-spiced paneer layered in toasted bread.",
        price: "₹149",
      },
    ],
  },
  {
    title: "Pizza",
    items: [
      {
        name: "Margherita Pizza",
        description: "Crispy crust with tangy tomato sauce and melted mozzarella.",
        price: "₹219",
      },
      {
        name: "Veg Loaded Pizza",
        description: "Piled high with fresh veggies and melted cheese.",
        price: "₹259",
      },
      {
        name: "Paneer Tikka Pizza",
        description: "Tangy paneer tikka, fresh veggies and aromatic spices.",
        price: "₹259",
      },
      {
        name: "Cheese Corn Pizza",
        description: "Creamy cheese and sweet corn on a perfectly baked crust.",
        price: "₹259",
      },
      {
        name: "Cheese Paneer Pizza",
        description: "Tomato sauce, succulent paneer and a generous cheese layer.",
        price: "₹259",
      },
      {
        name: "Heaven's Garden Pizza",
        description: "A garden of fresh vegetables on a crisp baked base.",
        price: "₹249",
      },
      {
        name: "Farmhouse Pizza",
        description: "Loaded with farm-fresh veggies and stretchy cheese.",
        price: "₹249",
      },
      {
        name: "Barbeque Pizza",
        description: "Smoky barbecue sauce with vegetables and melted cheese.",
        price: "₹249",
      },
    ],
  },
  {
    title: "Pasta",
    items: [
      {
        name: "Mac And Cheese Pasta",
        description: "Tender pasta in a velvety cheese sauce.",
        price: "₹249",
      },
      {
        name: "Pasta Alfredo (White Sauce)",
        description: "Smothered in a rich, creamy Alfredo sauce.",
        price: "₹259",
      },
      {
        name: "Pink Sauce Pasta",
        description: "A creamy, tangy blend of cream and zesty tomatoes.",
        price: "₹249",
      },
      {
        name: "Red Sauce Pasta",
        description: "Al dente pasta in a bold, tangy tomato sauce.",
        price: "₹249",
      },
    ],
  },
  {
    title: "Fries",
    items: [
      {
        name: "French Fries",
        description: "Golden and crunchy outside, soft inside.",
        price: "₹99",
      },
      {
        name: "Periperi Fries",
        description: "Crispy fries tossed in zesty peri peri seasoning.",
        price: "₹109",
      },
      {
        name: "Masala Fries",
        description: "Golden fries tossed in tangy, aromatic masala.",
        price: "₹109",
      },
      {
        name: "Cheese Fries",
        description: "Crispy fries smothered in rich, creamy cheese sauce.",
        price: "₹129",
      },
    ],
  },
  {
    title: "Nachos",
    items: [
      {
        name: "Nachos With Dip",
        description: "Crispy tortilla chips with a tangy, flavourful dip.",
        price: "₹99",
      },
      {
        name: "Cheese Nachos",
        description: "Tortilla chips loaded with melted cheese.",
        price: "₹139",
      },
      {
        name: "Mexican Nachos",
        description: "Tortilla chips topped with salsa, jalapeños and seasonings.",
        price: "₹149",
      },
      {
        name: "Mexican Cheese Nachos",
        description: "Melted cheese, salsa, jalapeños and zesty seasonings.",
        price: "₹169",
      },
    ],
  },
  {
    title: "Maggie",
    items: [
      {
        name: "Vegetable Maggie",
        description: "Classic Maggie tossed with fresh vegetables.",
        price: "₹79",
      },
      {
        name: "Cheese Maggie",
        description: "Comforting Maggie topped with melted cheese.",
        price: "₹99",
      },
      {
        name: "Cheese & Chilli Maggie",
        description: "Maggie with melted cheese and a chilli kick.",
        price: "₹99",
      },
    ],
  },
  {
    title: "Bread",
    items: [
      {
        name: "Garlic Bread",
        description: "Warm, buttery bread infused with garlic.",
        price: "₹79",
      },
      {
        name: "Cheese Garlic Bread",
        description: "Garlic bread loaded with melted cheese.",
        price: "₹99",
      },
      {
        name: "Chilli Cheese Garlic Bread",
        description: "Cheesy garlic bread with a fiery chilli kick.",
        price: "₹99",
      },
    ],
  },
  {
    title: "Extras",
    items: [
      {
        name: "Extra Cheese",
        description: "Add a generous layer of extra cheese to any dish.",
        price: "₹25",
      },
    ],
  },
  {
    title: "Mojitos",
    items: [
      {
        name: "Green Apple",
        description: "Crisp, refreshing and fizzing with mint.",
        price: "₹129",
      },
      {
        name: "Mint",
        description: "Classic cool mint over crushed ice.",
        price: "₹129",
      },
      {
        name: "Passion Fruit",
        description: "Tropical, tangy and wonderfully refreshing.",
        price: "₹129",
      },
      {
        name: "Blue Lagoon",
        description: "An electric blue refresher with citrus notes.",
        price: "₹129",
      },
      {
        name: "Blue Berry",
        description: "Sweet, mellow blueberry over crushed ice.",
        price: "₹139",
      },
      {
        name: "Orange Basil",
        description: "Bright orange with an aromatic basil twist.",
        price: "₹129",
      },
      {
        name: "Strawberry",
        description: "Sweet, juicy strawberry fizz.",
        price: "₹129",
      },
      {
        name: "Virgin",
        description: "The classic virgin mojito — lime, mint and soda.",
        price: "₹139",
      },
    ],
  },
  {
    title: "Sodas",
    items: [
      {
        name: "Fresh Lime Juice",
        description: "Freshly squeezed lime, served chilled.",
        price: "₹69",
      },
      {
        name: "Fresh Mint Juice",
        description: "Cool mint blended with fresh lime.",
        price: "₹79",
      },
      {
        name: "Lime Soda",
        description: "Fizzy soda with a sharp splash of lime.",
        price: "₹79",
      },
    ],
  },
  {
    title: "Mocktails",
    items: [
      {
        name: "Green Apple Chilly",
        description: "Sweet green apple with a surprising chilly kick.",
        price: "₹139",
      },
    ],
  },
  {
    title: "Milk Shakes",
    items: [
      {
        name: "Chocolate",
        description: "Thick, rich and blended with real chocolate.",
        price: "₹179",
      },
      {
        name: "Vanilla",
        description: "Smooth, creamy classic vanilla.",
        price: "₹179",
      },
      {
        name: "Nutella",
        description: "Blended thick with creamy hazelnut spread.",
        price: "₹199",
      },
      {
        name: "Strawberry",
        description: "Sweet, fruity and perfectly creamy.",
        price: "₹199",
      },
      {
        name: "Blueberry",
        description: "Mellow blueberry in a thick, cold shake.",
        price: "₹199",
      },
      {
        name: "Peanut Butter",
        description: "Rich, nutty and protein-packed.",
        price: "₹199",
      },
      {
        name: "Kitkat",
        description: "Crunchy wafer-chocolate blended into a thick shake.",
        price: "₹199",
      },
      {
        name: "Oreo",
        description: "Cookies-and-cream blended thick and cold.",
        price: "₹199",
      },
      {
        name: "Cold Coffee / Frappe",
        description: "Chilled, frothy and full of coffee kick.",
        price: "₹189",
      },
      {
        name: "Hazelnut Frappe",
        description: "Icy coffee blended with roasted hazelnut.",
        price: "₹199",
      },
      {
        name: "Choco Chip Shake",
        description: "Loaded with chocolate chips in every sip.",
        price: "₹219",
      },
      {
        name: "Ferrero Rocher",
        description: "A decadent shake topped with hazelnut chocolate.",
        price: "₹239",
      },
    ],
  },
  {
    title: "Ice Cream",
    items: [
      {
        name: "Honeymoon Special",
        description: "A house-special sundae made for sharing.",
        price: "₹239",
      },
      {
        name: "Gudbud",
        description: "A miluru of ice cream, fruits, jelly and nuts.",
        price: "₹239",
      },
      {
        name: "Double Sundae",
        description: "Two layers of ice cream, sauce and toppings.",
        price: "₹209",
      },
    ],
  },
];
