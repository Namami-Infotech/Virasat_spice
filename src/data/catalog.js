/* ==========================================================================
   THE VIRASHAT — Catalog & Brand Data (Real Packaging + Studio Photos)
   Pure Spices • Rich Heritage | Traditional Taste • Sweet Memories
   ========================================================================== */

export const BRAND = {
  name: "THE VIRASHAT",
  tagline: "Pure Spices • Rich Heritage",
  sweetsTitle: "THE VIRASHAT – SPECIAL SWEETS",
  sweetsTagline: "Traditional Taste • Sweet Memories",
  founder: "DALESH VAISHNAV",
  role: "Founder & Proprietor",
  phone: "9027463045",
  whatsapp: "919027463045",
  email: "thevirashat@gmail.com",
  address: "H.No. 24, Dhand Gonda, Aligarh - 202123, Uttar Pradesh",
  warehouseAddress:
    "House No. 2, KH No. 337 A, 3rd Floor, Aali Vihar, Sarita Vihar, South Delhi 110076, AALI, KALKAJI, South East, Delhi, 110076",
  copyright: "© 2026 THE VIRASHAT • Pure Spices • Rich Heritage"
};

export const HERO_SLIDES = [
  {
    id: 0,
    image: "/assets/images/hero-front.jpg",
    alt: "THE VIRASHAT Pure Spices in wooden bowls and mortar",
    heading: "THE VIRASHAT",
    subHeading: "Pure Spices • Rich Heritage",
    ctaLabel: "Explore Spices",
    ctaHref: "#spices"
  }
];

const STANDARD_WEIGHTS = ["50g", "100g", "200g"];
const makeWeightVariants = (front, back) =>
  STANDARD_WEIGHTS.map((weight) => (back ? { weight, front, back } : { weight, front }));

/* 16 Pure Spices for Best Products (using uploaded folder pack images) */
export const SPICES = [
  {
    id: "turmeric-powder",
    number: 1,
    name: "Turmeric Powder (Haldi)",
    hindi: "Haldi",
    fullTitle: "Turmeric Powder (Haldi)",
    category: "ground",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/Haldi/Haldi 1st 100gm.png",
    description:
      "Bring natural golden color and traditional flavor to your everyday cooking with THE VIRASHAT Turmeric Powder. Perfect for curries, dals, vegetables and a variety of Indian dishes.",
    variants: [
      {
        weight: "50g",
        front: "/assets/Haldi/Haldi 1st 100gm.png",
        back: "/assets/Haldi/Haldi 2nd 100gm.png"
      },
      {
        weight: "100g",
        front: "/assets/Haldi/Haldi 1st 100gm.png",
        back: "/assets/Haldi/Haldi 2nd 100gm.png"
      },
      {
        weight: "200g",
        front: "/assets/Haldi/Haldi 1st 200gm.png",
        back: "/assets/Haldi/Haldi 2st 200gm.png"
      }
    ]
  },
  {
    id: "red-chilli-powder",
    number: 2,
    name: "Red Chilli Powder (Lal Mirch)",
    hindi: "Lal Mirch",
    fullTitle: "Red Chilli Powder (Lal Mirch)",
    category: "ground",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/Lal Mirch/Lal Mirch 1st 50gm.png",
    description:
      "Add vibrant color and bold heat to your favorite dishes with THE VIRASHAT Red Chilli Powder. Ideal for curries, gravies, marinades and traditional Indian recipes.",
    variants: [
      {
        weight: "50g",
        front: "/assets/Lal Mirch/Lal Mirch 1st 50gm.png",
        back: "/assets/Lal Mirch/Lal Mirch 2nd 50gm.png"
      },
      {
        weight: "100g",
        front: "/assets/Lal Mirch/Lal Mirch 1st 100gm.png",
        back: "/assets/Lal Mirch/Lal Mirch 2nd 100gm.png"
      },
      {
        weight: "200g",
        front: "/assets/Lal Mirch/Lal Mirch 1st 200gm.png",
        back: "/assets/Lal Mirch/Lal Mirch 2nd 200gm.png"
      }
    ]
  },
  {
    id: "coriander-powder",
    number: 3,
    name: "Coriander Powder (Dhaniya)",
    hindi: "Dhaniya",
    fullTitle: "Coriander Powder (Dhaniya)",
    category: "ground",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/Dhania/Dhaniya 1st 50gm.png",
    description:
      "Enjoy the warm, aromatic flavor of coriander in your everyday meals. THE VIRASHAT Coriander Powder blends beautifully into curries, vegetables, dals and homemade masalas.",
    variants: [
      {
        weight: "50g",
        front: "/assets/Dhania/Dhaniya 1st 50gm.png",
        back: "/assets/Dhania/Dhaniya 2nd 50gm.png"
      },
      {
        weight: "100g",
        front: "/assets/Dhania/Dhaniya 1st 100gm.png",
        back: "/assets/Dhania/Dhaniya 2nd 100gm.png"
      },
      {
        weight: "200g",
        front: "/assets/Dhania/Dhaniya 1st 200gm.png",
        back: "/assets/Dhania/Dhaniya 2nd 200gm.png"
      }
    ]
  },
  {
    id: "cumin-powder",
    number: 4,
    name: "Cumin Powder (Jeera)",
    hindi: "Jeera",
    fullTitle: "Cumin Powder (Jeera)",
    category: "ground",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/Zera/Zeera 1st 50gm.png",
    description:
      "Give your food a distinctive earthy aroma and rich taste with THE VIRASHAT Cumin Powder. A perfect addition to dals, curries, raita and Indian snacks.",
    variants: [
      {
        weight: "50g",
        front: "/assets/Zera/Zeera 1st 50gm.png",
        back: "/assets/Zera/Zeera 2nd 50gm.png"
      },
      {
        weight: "100g",
        front: "/assets/Zera/Zeera 1st 100gm.png",
        back: "/assets/Zera/Zeera 2nd 100gm.png"
      },
      {
        weight: "200g",
        front: "/assets/Zera/Zeera 1st 100gm.png",
        back: "/assets/Zera/Zeera 2nd 100gm.png"
      }
    ]
  },
  {
    id: "whole-cumin-seeds",
    number: 5,
    name: "Whole Cumin Seeds (Sabut Jeera)",
    hindi: "Sabut Jeera",
    fullTitle: "Whole Cumin Seeds (Sabut Jeera)",
    category: "whole",
    categoryLabel: "Pure Spices",
    badge: "Whole",
    image: "/assets/Zera/Zeera 1st 100gm.png",
    description:
      "Enhance your cooking with the traditional aroma of whole cumin seeds. Perfect for tempering dals, curries, rice dishes and everyday Indian cooking.",
    variants: [
      {
        weight: "50g",
        front: "/assets/Zera/Zeera 1st 50gm.png",
        back: "/assets/Zera/Zeera 2nd 50gm.png"
      },
      {
        weight: "100g",
        front: "/assets/Zera/Zeera 1st 100gm.png",
        back: "/assets/Zera/Zeera 2nd 100gm.png"
      },
      {
        weight: "200g",
        front: "/assets/Zera/Zeera 1st 100gm.png",
        back: "/assets/Zera/Zeera 2nd 100gm.png"
      }
    ]
  },
  {
    id: "black-pepper-powder",
    number: 6,
    name: "Black Pepper Powder (Kali Mirch)",
    hindi: "Kali Mirch",
    fullTitle: "Black Pepper Powder (Kali Mirch)",
    category: "ground",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/Kali mirch/Kali mirch PD 1st 50gm.png",
    description:
      "Add a sharp, warm and distinctive peppery taste to your meals. Ideal for soups, vegetables, sauces, salads and everyday seasoning.",
    variants: makeWeightVariants(
      "/assets/Kali mirch/Kali mirch PD 1st 50gm.png",
      "/assets/Kali mirch/Kali mirch PD 2nd 50gm.png"
    )
  },
  {
    id: "whole-black-pepper",
    number: 7,
    name: "Whole Black Pepper (Sabut Kali Mirch)",
    hindi: "Sabut Kali Mirch",
    fullTitle: "Whole Black Pepper (Sabut Kali Mirch)",
    category: "whole",
    categoryLabel: "Pure Spices",
    badge: "Whole",
    image: "/assets/images/black-pepper.jpg",
    description:
      "Bring rich aroma and bold flavor to your kitchen with whole black peppercorns. Suitable for grinding, seasoning and traditional spice blends.",
    variants: makeWeightVariants("/assets/images/black-pepper.jpg")
  },
  {
    id: "garam-masala",
    number: 8,
    name: "Garam Masala",
    hindi: "Signature Blend",
    fullTitle: "Garam Masala",
    category: "blends",
    categoryLabel: "Pure Spices",
    badge: "Blend",
    image: "/assets/images/garam-masala.jpg",
    description:
      "Give your dishes a deliciously rich and aromatic finish with THE VIRASHAT Garam Masala. Perfect for curries, vegetables, paneer dishes and traditional Indian recipes.",
    variants: makeWeightVariants("/assets/images/garam-masala.jpg")
  },
  {
    id: "paneer-masala",
    number: 9,
    name: "Paneer Masala",
    hindi: "Signature Blend",
    fullTitle: "Paneer Masala",
    category: "blends",
    categoryLabel: "Pure Spices",
    badge: "Blend",
    image: "/assets/images/paneer-masala.jpg",
    description:
      "Make your paneer dishes more flavorful with THE VIRASHAT Paneer Masala. A convenient spice blend for preparing delicious paneer curries and restaurant-style meals at home.",
    variants: makeWeightVariants("/assets/images/paneer-masala.jpg")
  },
  {
    id: "black-salt",
    number: 10,
    name: "Black Salt (Kala Namak)",
    hindi: "Kala Namak",
    fullTitle: "Black Salt (Kala Namak)",
    category: "blends",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/images/salts.jpg",
    description:
      "Add a distinctive tangy and savory taste to your favorite foods with THE VIRASHAT Black Salt. Great for chaats, raita, salads, fruits and refreshing drinks.",
    variants: makeWeightVariants("/assets/images/salts.jpg")
  },
  {
    id: "rock-salt",
    number: 11,
    name: "Rock Salt (Sendha Namak)",
    hindi: "Sendha Namak",
    fullTitle: "Rock Salt (Sendha Namak)",
    category: "blends",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/images/salts.jpg",
    description:
      "A traditional choice for everyday seasoning and special recipes. THE VIRASHAT Rock Salt is suitable for a variety of dishes and fasting preparations.",
    variants: makeWeightVariants("/assets/images/salts.jpg")
  },
  {
    id: "green-cardamom",
    number: 12,
    name: "Green Cardamom (Elaichi)",
    hindi: "Elaichi",
    fullTitle: "Green Cardamom (Elaichi)",
    category: "whole",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/images/cardamom.jpg",
    description:
      "Enjoy the sweet, refreshing aroma of green cardamom. Perfect for tea, desserts, sweets and traditional Indian recipes.",
    variants: makeWeightVariants("/assets/images/cardamom.jpg")
  },
  {
    id: "asafoetida",
    number: 13,
    name: "Asafoetida (Hing)",
    hindi: "Hing",
    fullTitle: "Asafoetida (Hing)",
    category: "blends",
    categoryLabel: "Pure Spices",
    badge: "Pure",
    image: "/assets/images/hing.jpg",
    description:
      "Add a distinctive aroma and savory flavor to your cooking with THE VIRASHAT Asafoetida. A traditional ingredient for dals, curries and vegetable dishes.",
    variants: makeWeightVariants("/assets/images/hing.jpg")
  },
  {
    id: "mustard-seeds",
    number: 14,
    name: "Mustard Seeds (Rai)",
    hindi: "Rai",
    fullTitle: "Mustard Seeds (Rai)",
    category: "whole",
    categoryLabel: "Pure Spices",
    badge: "Whole",
    image: "/assets/images/seeds.jpg",
    description:
      "Bring a traditional touch to your cooking with THE VIRASHAT Mustard Seeds. Ideal for tempering, pickles, chutneys and a variety of Indian recipes.",
    variants: makeWeightVariants("/assets/images/seeds.jpg")
  },
  {
    id: "fenugreek-seeds",
    number: 15,
    name: "Fenugreek Seeds (Methi Dana)",
    hindi: "Methi Dana",
    fullTitle: "Fenugreek Seeds (Methi Dana)",
    category: "whole",
    categoryLabel: "Pure Spices",
    badge: "Whole",
    image: "/assets/images/seeds.jpg",
    description:
      "Add a distinctive earthy and slightly bitter flavor to your recipes. Perfect for pickles, spice blends, curries and traditional Indian cooking.",
    variants: makeWeightVariants("/assets/images/seeds.jpg")
  },
  {
    id: "carom-seeds",
    number: 16,
    name: "Carom Seeds (Ajwain)",
    hindi: "Ajwain",
    fullTitle: "Carom Seeds (Ajwain)",
    category: "whole",
    categoryLabel: "Pure Spices",
    badge: "Whole",
    image: "/assets/images/seeds.jpg",
    description:
      "Give your food a bold, aromatic taste with THE VIRASHAT Carom Seeds. Commonly used in parathas, snacks, pakoras and traditional recipes.",
    variants: makeWeightVariants("/assets/images/seeds.jpg")
  }
];

export const SWEETS = [
  {
    id: "special-sweets-chamcham",
    number: 1,
    name: "Special Chamcham",
    hindi: "Rich Khoa-Based Preparation",
    fullTitle: "Special Sweets (Chamcham)",
    category: "sweets",
    categoryLabel: "Special Sweets",
    badge: "Sweet",
    image: "/assets/images/special-chamcham.jpg",
    description:
      "Experience the delightful taste of traditional Indian sweets with THE VIRASHAT Special Chamcham. Made with a rich, traditional khoa-based preparation, this sweet treat is perfect for festivals, celebrations and special family moments. Enjoy a touch of sweetness in every bite."
  },
  {
    id: "chamcham-2-pieces",
    number: 2,
    name: "Chamcham – 2 Pieces Pack",
    hindi: "Convenient Personal Pack",
    fullTitle: "Chamcham – 2 Pieces Pack",
    category: "sweets",
    categoryLabel: "Special Sweets",
    badge: "2 Pcs",
    image: "/assets/images/chamcham-2pcs-front.jpg",
    description:
      "A perfect little treat for yourself or someone special. THE VIRASHAT 2 Pieces Chamcham Pack brings traditional sweetness in a convenient pack, ideal for personal enjoyment and small celebrations.",
    variants: [
      {
        weight: "2 Pcs",
        front: "/assets/images/chamcham-2pcs-front.jpg",
        back: "/assets/images/chamcham-2pcs-back.jpg"
      }
    ]
  },
  {
    id: "chamcham-4-pieces",
    number: 3,
    name: "Chamcham – 4 Pieces Pack",
    hindi: "Family & Gifting Pack",
    fullTitle: "Chamcham – 4 Pieces Pack",
    category: "sweets",
    categoryLabel: "Special Sweets",
    badge: "4 Pcs",
    image: "/assets/images/chamcham-4pcs-front.jpg",
    description:
      "Share happiness with THE VIRASHAT 4 Pieces Chamcham Pack. A delightful choice for family gatherings, festive occasions and gifting to your loved ones.",
    variants: [
      {
        weight: "4 Pcs",
        front: "/assets/images/chamcham-4pcs-front.jpg",
        back: "/assets/images/chamcham-4pcs-back.jpg"
      }
    ]
  }
];

export const PRODUCTS = [...SPICES, ...SWEETS];

export const STORY_POSTS = [
  {
    id: "sweet-tradition",
    title: "A Sweet Tradition",
    author: "THE VIRASHAT – Special Sweets",
    date: "Traditional Taste • Sweet Memories",
    tag: "Special Chamcham",
    image: "/assets/images/special-chamcham.jpg",
    body: "At THE VIRASHAT, we bring together the charm of traditional Indian sweets and the joy of sharing special moments. Made with a rich, traditional khoa-based preparation, every 2 Pieces and 4 Pieces Chamcham pack is made to make your celebrations a little sweeter.",
    ctaLabel: "Explore Special Sweets",
    ctaHref: "#sweets"
  },
  {
    id: "pure-spices-heritage",
    title: "Pure Spices • Rich Heritage",
    author: "DALESH VAISHNAV • Founder",
    date: "Aligarh, Uttar Pradesh",
    tag: "16 Authentic Spices",
    image: "/assets/Haldi/Haldi 1st 100gm.png",
    body: "THE VIRASHAT brings pure Indian spices and traditional sweets together under one heritage brand — from golden Turmeric Powder (Haldi), bold Red Chilli Powder, and Coriander Powder to Garam Masala, Hing, Mineral Salts, and whole tempering seeds.",
    ctaLabel: "Explore Pure Spices",
    ctaHref: "#spices"
  }
];
