export interface BakeryItem {
  id: number;
  name: string;
  price: number | string;
  category: "wedding" | "other-parties";
  categoryLabel: string;
  subcategory: string;
  desc?: string;
  img?: string;
  badge?: string;
  icon?: string;
  inclusions?: { name: string; quantity: number }[];
  photo?: boolean;
}

export const BAKERY_CATEGORIES = [
  { key: "all", label: "All Bakery", icon: "🎂" },
  { key: "wedding", label: "Wedding Cakes", icon: "💍" },
  { key: "other-parties", label: "Other Parties Cakes", icon: "🍰" },
];

export const BAKERY_ITEMS: BakeryItem[] = [
{
  "id": 9100,
  "name": "2-Tier Cake Package",
  "price": 200000,
  "category": "wedding",
  "categoryLabel": "Wedding Cakes",
  "subcategory": "Custom Cake Packages",
  "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/2-tier.webp",
  "photo": true,
  "badge": "2 Tiers",
  "inclusions": [
    {
      "name": "Popper",
      "quantity": 1
    },
    {
      "name": "Fireworks",
      "quantity": 1
    },
    {
      "name": "Candles",
      "quantity": 1
    },
    {
      "name": "Giveaway cakes",
      "quantity": 2
    },
    {
      "name": "Champagne(Non-Alc)",
      "quantity": 1
    },
    {
      "name": "Transport(Kigali)",
      "quantity": 1
    }
  ]
},
{
  "id": 9101,
  "name": "3-Tier Cake Package",
  "price": 380000,
  "category": "wedding",
  "categoryLabel": "Wedding Cakes",
  "subcategory": "Custom Cake Packages",
  "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/3-tier.webp",
  "photo": true,
  "badge": "3 Tiers",
  "inclusions": [
    {
      "name": "Popper",
      "quantity": 1
    },
    {
      "name": "Fireworks",
      "quantity": 1
    },
    {
      "name": "Candles",
      "quantity": 1
    },
    {
      "name": "Giveaway cakes",
      "quantity": 2
    },
    {
      "name": "Champagne(Non-Alc)",
      "quantity": 1
    },
    {
      "name": "Transport(Kigali)",
      "quantity": 1
    }
  ]
},
{
  "id": 9102,
  "name": "4-Tier Cake Package",
  "price": 500000,
  "category": "wedding",
  "categoryLabel": "Wedding Cakes",
  "subcategory": "Custom Cake Packages",
  "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/4-tier.webp",
  "photo": true,
  "badge": "4 Tiers",
  "inclusions": [
    {
      "name": "Popper",
      "quantity": 1
    },
    {
      "name": "Fireworks",
      "quantity": 1
    },
    {
      "name": "Candles",
      "quantity": 1
    },
    {
      "name": "Giveaway cakes",
      "quantity": 2
    },
    {
      "name": "Champagne(Non-Alc)",
      "quantity": 1
    },
    {
      "name": "Transport(Kigali)",
      "quantity": 1
    }
  ]
},
{
  "id": 9103,
  "name": "5-Tier Cake Package",
  "price": 650000,
  "category": "wedding",
  "categoryLabel": "Wedding Cakes",
  "subcategory": "Custom Cake Packages",
  "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/5-tier.webp",
  "photo": true,
  "badge": "5 Tiers",
  "inclusions": [
    {
      "name": "Popper",
      "quantity": 1
    },
    {
      "name": "Fireworks",
      "quantity": 1
    },
    {
      "name": "Candles",
      "quantity": 1
    },
    {
      "name": "Giveaway cakes",
      "quantity": 2
    },
    {
      "name": "Champagne(Non-Alc)",
      "quantity": 1
    },
    {
      "name": "Transport(Kigali)",
      "quantity": 1
    }
  ]
},
{
  "id": 9104,
  "name": "6-Tier Cake Package",
  "price": 750000,
  "category": "wedding",
  "categoryLabel": "Wedding Cakes",
  "subcategory": "Custom Cake Packages",
  "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/6-tier.webp",
  "photo": true,
  "badge": "6 Tiers",
  "inclusions": [
    {
      "name": "Popper",
      "quantity": 1
    },
    {
      "name": "Fireworks",
      "quantity": 1
    },
    {
      "name": "Candles",
      "quantity": 1
    },
    {
      "name": "Giveaway cakes",
      "quantity": 2
    },
    {
      "name": "Champagne(Non-Alc)",
      "quantity": 1
    },
    {
      "name": "Transport(Kigali)",
      "quantity": 1
    }
  ]
},
{
  "id": 9105,
  "name": "7-Tier Cake Package",
  "price": 900000,
  "category": "wedding",
  "categoryLabel": "Wedding Cakes",
  "subcategory": "Custom Cake Packages",
  "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/7-tier.webp",
  "photo": true,
  "badge": "7 Tiers",
  "inclusions": [
    {
      "name": "Popper",
      "quantity": 1
    },
    {
      "name": "Fireworks",
      "quantity": 1
    },
    {
      "name": "Candles",
      "quantity": 1
    },
    {
      "name": "Giveaway cakes",
      "quantity": 2
    },
    {
      "name": "Champagne(Non-Alc)",
      "quantity": 1
    },
    {
      "name": "Transport(Kigali)",
      "quantity": 1
    }
  ]
},
{
  "id": 9120,
  "name": "6 Inches Cake",
  "price": 15000,
  "category": "other-parties",
  "categoryLabel": "Other Parties Cakes",
  "subcategory": "Celebration Cakes",
  "desc": "For other parties, birthdays and intimate celebrations. Share your preferred flavor and decoration with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/6-inches-7ecd2fae.webp",
  "photo": true,
  "badge": "Made to Order"
},
{
  "id": 9121,
  "name": "8 Inches Cake",
  "price": 20000,
  "category": "other-parties",
  "categoryLabel": "Other Parties Cakes",
  "subcategory": "Celebration Cakes",
  "desc": "For other parties, birthdays and intimate celebrations. Share your preferred flavor and decoration with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/8-inches-c0e66f21.webp",
  "photo": true,
  "badge": "Made to Order"
},
{
  "id": 9122,
  "name": "10 Inches Cake",
  "price": 25000,
  "category": "other-parties",
  "categoryLabel": "Other Parties Cakes",
  "subcategory": "Celebration Cakes",
  "desc": "For other parties, birthdays and intimate celebrations. Share your preferred flavor and decoration with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/10-inches-d6811f85.webp",
  "photo": true,
  "badge": "Made to Order"
},
{
  "id": 9123,
  "name": "12 Inches Cake",
  "price": 35000,
  "category": "other-parties",
  "categoryLabel": "Other Parties Cakes",
  "subcategory": "Celebration Cakes",
  "desc": "For other parties, birthdays and intimate celebrations. Share your preferred flavor and decoration with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/12-inches-946a32bb.webp",
  "photo": true,
  "badge": "Made to Order"
},
{
  "id": 9124,
  "name": "6 + 10 Inches Tiered Cake",
  "price": 60000,
  "category": "other-parties",
  "categoryLabel": "Other Parties Cakes",
  "subcategory": "Celebration Cakes",
  "desc": "For other parties, birthdays and intimate celebrations. Share your preferred flavor and decoration with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/6-10-inches-3929a691.webp",
  "photo": true,
  "badge": "Made to Order"
},
{
  "id": 9125,
  "name": "8 + 12 Inches Tiered Cake",
  "price": 80000,
  "category": "other-parties",
  "categoryLabel": "Other Parties Cakes",
  "subcategory": "Celebration Cakes",
  "desc": "For other parties, birthdays and intimate celebrations. Share your preferred flavor and decoration with our bakery team.",
  "img": "/sgc-bakery/Images/cakes/8-12-inches.webp",
  "photo": true,
  "badge": "Made to Order"
},
];
