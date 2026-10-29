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
        description: "A warm bowl packed with fresh vegetables and aromatic herbs.",
        price: "₹99",
      },
      {
        name: "Hot and Sour Soup",
        description: "A perfect balance of spicy and tangy.",
        price: "₹99",
      },
      {
        name: "Man Chow Soup",
        description: "Rich savoury broth with fresh vegetables, topped with crispy fried noodles.",
        price: "₹119",
      },
      {
        name: "Lemon Coriander Soup",
        description: "A light, flavourful broth infused with lemon and fresh coriander.",
        price: "₹119",
      },
      {
        name: "Chinese Tom Yum Soup",
        description: "A bold fusion of Thai and Chinese culinary magic.",
        price: "₹119",
      },
      {
        name: "Wonton Soup",
        description: "Soft handmade wontons served in a flavourful aromatic broth.",
        price: "₹119",
      },
    ],
  },
  {
    title: "Starters",
    items: [
      {
        name: "Chilly Garlic Potatoes",
        description: "Crispy golden fries tossed in a fiery garlic sauce with a hint of tang.",
        price: "₹119",
      },
      {
        name: "Honey Chilly Potatoes",
        description: "Crispy fries glazed in honey and fiery chilli sauce, topped with sesame.",
        price: "₹149",
      },
      {
        name: "Singaporean Potatoes",
        description: "Golden potatoes tossed in a bold, aromatic spice blend with a hint of sweetness.",
        price: "₹149",
      },
      {
        name: "Chilly Gobi",
        description: "Crispy cauliflower florets in a bold, spicy chilli-garlic sauce.",
        price: "₹139",
      },
      {
        name: "Crisp Fried Gobi",
        description: "Golden-fried cauliflower in a light, flavourful batter — perfect for sharing.",
        price: "₹149",
      },
      {
        name: "Gobi Teriyaki",
        description: "Crispy cauliflower in glossy teriyaki sauce, garnished with sesame and spring onion.",
        price: "₹139",
      },
      {
        name: "Gobi Manchurian",
        description: "Crispy cauliflower tossed in tangy Manchurian sauce — dry or gravy.",
        price: "₹139",
      },
      {
        name: "Honey Chilli Gobi",
        description: "Crunch, sweetness and spice — cauliflower in honey chilli glaze with sesame.",
        price: "₹159",
      },
      {
        name: "Gobi Singaporean",
        description: "Cauliflower florets in spicy, tangy Singaporean-style sauces.",
        price: "₹159",
      },
      {
        name: "Gobi in Ginger and Schezwan",
        description: "Cauliflower tossed in a heat-and-zest ginger schezwan sauce.",
        price: "₹159",
      },
      {
        name: "Veg Ball Manchurian",
        description: "Golden vegetable balls in tangy Manchurian sauce — dry or gravy.",
        price: "₹159",
      },
      {
        name: "Chilly Garlic Paneer",
        description: "Succulent paneer cubes in a fiery garlic-chilli sauce.",
        price: "₹149",
      },
      {
        name: "Paneer in Garlic and Schezwan",
        description: "Soft paneer tossed in bold schezwan sauce with aromatic garlic.",
        price: "₹159",
      },
      {
        name: "Honey Chilly Paneer",
        description: "Crispy paneer in a honey glaze with a fiery chilli kick and sesame.",
        price: "₹159",
      },
      {
        name: "Dragon Chilly Paneer",
        description: "Paneer cubes tossed in a bold, fiery dragon sauce with garlic and chillies.",
        price: "₹159",
      },
      {
        name: "Paneer Teriyaki",
        description: "Crispy paneer cubes glazed in sweet-savoury teriyaki.",
        price: "₹159",
      },
      {
        name: "Singaporean Paneer",
        description: "Paneer cubes in a fiery, tangy Singaporean-style sauce.",
        price: "₹159",
      },
      {
        name: "Chilly Baby Corn",
        description: "Golden baby corn tossed in bold, spicy chilli-garlic sauce.",
        price: "₹139",
      },
      {
        name: "Baby Corn Manchurian",
        description: "Crispy baby corn in rich, tangy Manchurian sauce.",
        price: "₹139",
      },
      {
        name: "Honey Chilly Baby Corn",
        description: "Baby corn glazed in honey chilli — sweetness and spice in every bite.",
        price: "₹159",
      },
      {
        name: "Dragon Chilly Baby Corn",
        description: "Baby corn tossed in fiery dragon sauce with savoury spices.",
        price: "₹159",
      },
      {
        name: "Chilly Pepper Corn",
        description: "Crunchy peppercorns and fiery chillies with a tangy twist.",
        price: "₹139",
      },
      {
        name: "Singaporean Baby Corn",
        description: "Baby corn in a zesty, spicy Singaporean-style sauce.",
        price: "₹159",
      },
      {
        name: "Chilly Mushroom",
        description: "Fresh mushrooms in a spicy, savoury chilli-garlic sauce.",
        price: "₹139",
      },
      {
        name: "Mushroom Teriyaki",
        description: "Mushrooms tossed in glossy, sweet-savoury teriyaki sauce.",
        price: "₹159",
      },
      {
        name: "Dragon Chilly Mushroom",
        description: "Mushrooms in a fiery dragon sauce — for the serious spice lovers.",
        price: "₹159",
      },
      {
        name: "Crispy Fried Mushroom",
        description: "Mushrooms in a light crispy batter, fried to golden perfection.",
        price: "₹159",
      },
      {
        name: "Honey Chilli Mushroom",
        description: "Crispy mushrooms in a honey glaze with a spicy chilli kick.",
        price: "₹159",
      },
      {
        name: "Butter Garlic Mushroom",
        description: "Mushrooms sautéed in creamy butter with aromatic garlic and herbs.",
        price: "₹159",
      },
    ],
  },
  {
    title: "Momos",
    items: [
      {
        name: "Steamed Momos",
        description: "Soft, fluffy dumplings steamed to perfection, with savoury fillings.",
        price: "₹119",
      },
      {
        name: "Fried Momos",
        description: "Bite-sized dumplings deep-fried to golden, crunchy perfection.",
        price: "₹149",
      },
      {
        name: "Schezwan Tossed Steamed Momos",
        description: "Juicy steamed momos tossed in bold, spicy schezwan sauce.",
        price: "₹169",
      },
      {
        name: "Paneer Momos / Fried",
        description: "Stuffed with soft, spiced paneer and fried to golden perfection.",
        price: "₹169",
      },
      {
        name: "Momos Combo",
        description: "An assortment of steamed, fried and schezwan-tossed momos with spicy dips.",
        price: "₹219",
      },
    ],
  },
  {
    title: "Noodles",
    items: [
      {
        name: "Veg Noodles",
        description: "Stir-fried with fresh vegetables and a delicious blend of sauces.",
        price: "₹149",
      },
      {
        name: "Hakka Noodles",
        description: "Wok-tossed with crunchy vegetables and aromatic spices.",
        price: "₹159",
      },
      {
        name: "Chilli Garlic Noodles",
        description: "Wok-tossed with fresh vegetables, bold garlic and fiery chillies.",
        price: "₹149",
      },
      {
        name: "Mushroom Noodles",
        description: "Stir-fried with fresh mushrooms, crunchy veggies and flavourful sauces.",
        price: "₹159",
      },
      {
        name: "Schezwan Noodles",
        description: "Wok-tossed with vegetables and bold schezwan sauce — turn up the heat.",
        price: "₹159",
      },
    ],
  },
  {
    title: "Chinese Rice",
    items: [
      {
        name: "Veg Fried Rice",
        description: "Wok-tossed with fresh vegetables, fragrant spices and savoury sauces.",
        price: "₹149",
      },
      {
        name: "Schezwan Fried Rice",
        description: "Stir-fried with vegetables and bold schezwan sauce.",
        price: "₹179",
      },
      {
        name: "Paneer Fried Rice",
        description: "Soft paneer cubes stir-fried with vegetables and aromatic spices.",
        price: "₹169",
      },
      {
        name: "Mushroom Rice",
        description: "Wok-tossed with fresh mushrooms, crunchy vegetables and savoury spices.",
        price: "₹159",
      },
      {
        name: "Bamboo Shoot Rice",
        description: "Stir-fried with tender bamboo shoots and fresh vegetables.",
        price: "₹199",
      },
      {
        name: "Chilly Garlic Fried Rice",
        description: "Wok-tossed with vegetables, garlic and a spicy chilli kick.",
        price: "₹149",
      },
      {
        name: "Corn Fried Rice",
        description: "Sweet corn kernels stir-fried with vegetables and aromatic spices.",
        price: "₹149",
      },
      {
        name: "Triple Schezwan Fried Rice",
        description: "Triple the heat — vegetables and bold schezwan sauce in every bite.",
        price: "₹219",
      },
    ],
  },
  {
    title: "Chop Suey",
    items: [
      {
        name: "Chinese Chop Suey",
        description: "Crispy noodles topped with vegetables and stir-fried in a flavourful sauce.",
        price: "₹219",
      },
      {
        name: "American Chop Suey",
        description: "Crispy fried noodles topped with a savoury mix in a tangy sauce.",
        price: "₹219",
      },
      {
        name: "Dragon Chop Suey",
        description: "Crispy noodles under a fiery, tangy sauce loaded with fresh vegetables.",
        price: "₹219",
      },
    ],
  },
  {
    title: "Burgers",
    items: [
      {
        name: "Veg Burger",
        description: "Toasted bun, seasoned veggie patty, fresh lettuce, tomato and tangy sauces.",
        price: "₹69",
      },
      {
        name: "Paneer Burger",
        description: "A soft bun packed with spiced paneer patty, crisp veggies and tangy sauces.",
        price: "₹79",
      },
      {
        name: "Cheese Veg Burger",
        description: "Spiced veggie patty topped with creamy cheese and fresh veggies.",
        price: "₹89",
      },
      {
        name: "Aloo Tikki Burger",
        description: "Crispy, golden aloo tikki with fresh veggies in a soft bun.",
        price: "₹69",
      },
      {
        name: "Mexican Burger",
        description: "Tangy salsa, creamy guacamole and a kick of spicy jalapeños.",
        price: "₹89",
      },
    ],
  },
  {
    title: "Sandwich",
    items: [
      {
        name: "Veg Grill Sandwich",
        description: "Fresh veggies, melted cheese and savoury sauces, grilled to perfection.",
        price: "₹79",
      },
      {
        name: "Cheese Garlic Corn Sandwich",
        description: "Creamy cheese, aromatic garlic and sweet corn in toasted bread.",
        price: "₹99",
      },
      {
        name: "Creamy Sandwich",
        description: "Creamy cheese, fresh veggies and flavourful spreads layered in soft bread.",
        price: "₹89",
      },
      {
        name: "Paneer Sandwich",
        description: "Spiced grilled paneer, fresh veggies and tangy sauces.",
        price: "₹99",
      },
      {
        name: "Spinach Corn Sandwich",
        description: "Fresh spinach, sweet corn and creamy cheese in crispy toasted bread.",
        price: "₹99",
      },
    ],
  },
  {
    title: "Pizza",
    items: [
      {
        name: "Margherita",
        description: "Crispy crust with tangy tomato sauce, fresh mozzarella and aromatic basil.",
        price: "₹219",
      },
      {
        name: "Veg Loaded",
        description: "Piled high with fresh veggies, melted cheese and savoury tomato sauce.",
        price: "₹219",
      },
      {
        name: "Paneer Tikka Pizza",
        description: "Tangy paneer tikka, fresh veggies, melted cheese and aromatic spices.",
        price: "₹219",
      },
      {
        name: "Cheese Corn Pizza",
        description: "Creamy cheese and sweet corn on a perfectly baked crust.",
        price: "₹199",
      },
      {
        name: "Cheese Paneer Pizza",
        description: "Tomato sauce, succulent paneer cubes and a generous layer of melted cheese.",
        price: "₹219",
      },
    ],
  },
  {
    title: "Pasta",
    items: [
      {
        name: "Spinach Corn Mac 'n' Cheese",
        description: "Tender pasta in a velvety cheese sauce with spinach and sweet corn.",
        price: "₹179",
      },
      {
        name: "Pasta Pesto",
        description: "Al dente pasta in a fragrant pesto of basil, garlic, olive oil and pine nuts.",
        price: "₹179",
      },
      {
        name: "Pasta Alfredo",
        description: "Smothered in a rich, velvety Alfredo sauce of butter, cream and parmesan.",
        price: "₹179",
      },
      {
        name: "White Cream Cheese Veg",
        description: "Al dente pasta in a creamy white cheese sauce loaded with vegetables.",
        price: "₹179",
      },
      {
        name: "Pasta Arboreta",
        description: "Al dente pasta in a rich blend of fresh herbs, vegetables and savoury sauces.",
        price: "₹179",
      },
      {
        name: "Pink Sauce Pasta",
        description: "Creamy, tangy sauce of rich cream and zesty tomatoes.",
        price: "₹179",
      },
    ],
  },
  {
    title: "Fries",
    items: [
      {
        name: "French Fries",
        description: "Golden and crunchy outside, soft inside — always delicious.",
        price: "₹69",
      },
      {
        name: "Peri Peri Fries",
        description: "Crispy fries tossed in zesty, spicy peri peri seasoning.",
        price: "₹79",
      },
      {
        name: "Masala Fries",
        description: "Golden fries tossed in tangy, aromatic masala seasoning.",
        price: "₹79",
      },
      {
        name: "Cheese Fries",
        description: "Crispy fries smothered in rich, creamy cheese sauce.",
        price: "₹99",
      },
    ],
  },
  {
    title: "Nachos",
    items: [
      {
        name: "Nachos with Dip",
        description: "Crispy tortilla chips served with a tangy, flavourful dip.",
        price: "₹69",
      },
      {
        name: "Cheese Nachos with Dip",
        description: "Tortilla chips loaded with melted cheese and a tangy dip.",
        price: "₹89",
      },
      {
        name: "Masala Cheese Nachos with Dip",
        description: "Melted cheese, tangy masala seasoning and a flavourful dip.",
        price: "₹99",
      },
      {
        name: "Mixicon Nachos",
        description: "Tortilla chips, melted cheese, fresh veggies and zesty seasonings with dip.",
        price: "₹119",
      },
    ],
  },
  {
    title: "Sizzlers",
    items: [
      {
        name: "Chinese Sizzler",
        description: "A sizzling platter of stir-fried noodles, crispy veggies and flavourful sauces.",
        price: "₹259",
      },
      {
        name: "Continental Special",
        description: "Grilled veggies, creamy mash, herbed rice, seasoned patties and rich sauce.",
        price: "₹249",
      },
    ],
  },
  {
    title: "Milk Shakes",
    items: [
      {
        name: "Vanilla Milk Shake",
        description: "Rich, creamy milk blended with luscious vanilla ice cream.",
        price: "₹99",
      },
      {
        name: "Caramel Popcorn Milk Shake",
        description: "Caramel-infused shake topped with crispy caramel popcorn.",
        price: "₹109",
      },
      {
        name: "Nutella Milk Shake",
        description: "Rich Nutella, chilled milk and velvety ice cream with whipped cream.",
        price: "₹109",
      },
      {
        name: "Strawberry Milk Shake",
        description: "Juicy strawberries, rich ice cream and creamy milk.",
        price: "₹109",
      },
      {
        name: "Blueberry Milk Shake",
        description: "Juicy blueberries blended with ice cream and creamy milk.",
        price: "₹109",
      },
      {
        name: "Peanut Butter Banana Milk Shake",
        description: "Ripe bananas, smooth peanut butter and chilled milk.",
        price: "₹139",
      },
      {
        name: "Litchi Colada",
        description: "Juicy litchis, creamy coconut and rich milk — smooth and refreshing.",
        price: "₹109",
      },
    ],
  },
  {
    title: "Smoothies",
    items: [
      {
        name: "Apple Peanut Smoothie",
        description: "Fresh apples, creamy peanut butter and chilled milk — wholesome and filling.",
        price: "₹119",
      },
      {
        name: "Strawberry Smoothie",
        description: "A creamy blend of fresh strawberries, yogurt and a touch of sweetness.",
        price: "₹119",
      },
      {
        name: "Corn Flakes Smoothie",
        description: "Crunchy cornflakes, creamy yogurt and a touch of sweetness.",
        price: "₹119",
      },
    ],
  },
  {
    title: "Mojitos",
    items: [
      {
        name: "Strawberry Fizz",
        description: "Fresh strawberries, mint, lime and a splash of soda.",
        price: "₹99",
      },
      {
        name: "Green Apple",
        description: "Green apples, mint, lime and a fizzy, cooling splash of soda.",
        price: "₹99",
      },
      {
        name: "Mint Breeze",
        description: "Fresh mint, lime and a hint of sweetness, topped with soda.",
        price: "₹99",
      },
      {
        name: "Passion Fruit",
        description: "Fresh passion fruit, mint, lime and a fizzy splash of soda.",
        price: "₹99",
      },
      {
        name: "Blue Lagoon",
        description: "Lime, mint and blue curaçao topped with soda for a citrusy kick.",
        price: "₹99",
      },
    ],
  },
  {
    title: "Mocktails",
    items: [
      {
        name: "Virgin Pina Colada",
        description: "Creamy coconut milk, pineapple juice and a touch of sweetness.",
        price: "₹69",
      },
      {
        name: "Shirley Temple",
        description: "A fizzy blend of ginger ale, grenadine and a maraschino cherry.",
        price: "₹89",
      },
      {
        name: "Blue Lagoon",
        description: "Lime, blue curaçao syrup and soda — fizzy, tangy and vibrant.",
        price: "₹89",
      },
      {
        name: "Love Passion",
        description: "Sweet and tangy passion fruit with citrus juices, served chilled.",
        price: "₹99",
      },
      {
        name: "Twisster",
        description: "Citrus, mint and soda — zesty, fizzy and refreshing.",
        price: "₹99",
      },
      {
        name: "Caribbean Blue",
        description: "Tropical fruit juices, coconut and a splash of blue syrup.",
        price: "₹99",
      },
    ],
  },
];
