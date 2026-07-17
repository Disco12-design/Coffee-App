// Banner Images
export const BANNER = [
  {
    id: 1,
    title: "Coffee & Pastries",
    subtitle: "The perfect combination.",
    image: require("./banner/banner1.png")
  },
  {
    id: 2,
    title: "Rich, Velvety Mocha",
    subtitle: "Where coffee meets chocolate.",
    image: require("./banner/banner2.png")
  },
  {
    id: 3,
    title: "Chill Out, Cool Down",
    subtitle: "Frappes & iced coffee to beat the heat.",
    image: require("./banner/banner3.png")
  },
  {
    id: 4,
    title: "Good Days Start With Coffee",
    subtitle: "Freshly brewed. Perfectly you.",
    image: require("./banner/banner4.png")
  },
];


export const CATEGORY = [

      {
    id: 1,
    name: "All",
    image: require("./categories/all.png"),
  },
  {
    id: 2,
    name: "Hot Coffee",
    image: require("./categories/hot-coffee.png"),
  },
  {
    id: 3,
    name: "Iced Coffee",
    image: require("./categories/iced-coffee.png"),
  },
  {
    id: 4,
    name: "Frappes",
    image: require("./categories/frappes.png"),
  },
  {
    id: 5,
    name: "Mech",
    image: require("./categories/mech.png"),
  },

]

export const POPULAR = [
  {
    id: "1",
    name: "Cappuccino",
    image: [require('./popular/popular1.png')],
    description: "Rich espresso topped with velvety steamed milk foam — a classic done right.",
    price: 32.00,
    ratings: {
      average: 4.8,
      count: 23
    },
    tag: "Bestseller",
    sizes: ["S", "M", "L"],
  },
  {
    id: "2",
    name: "Iced Latte",
    image: [require('./popular/popular2.png')],
    description: "Smooth espresso over cold milk and ice — refreshing, mellow, and perfect for warm days.",
    price: 35.00,
    ratings: {
      average: 4.2,
    },
    tag: "Fan Favorite",
    sizes: ["S", "M", "L"],
  },
  {
    id: "3",
    name: "Mocha",
    image: [require('./popular/popular3.png')],
    description: "A decadent blend of espresso, steamed milk, and rich chocolate — dessert in a cup.",
    price: 38.00,
    ratings: {
      average: 4.9,
    },
    tag: "Chef's Pick",
    sizes: ["S", "M", "L"],
  },
  {
    id: "4",
    name: "Caramel Frappe",
    image: [require('./popular/popular4.png')],
    description: "Blended cold coffee swirled with caramel and topped with whipped cream — sweet, cold, and bold.",
    price: 40.00,
    ratings: {
      average: 4.4
    },
    tag: "New",
    sizes: ["S", "M", "L"],
  },
];

export const dummyWishlist = [
  POPULAR[0],
  POPULAR[2],
]