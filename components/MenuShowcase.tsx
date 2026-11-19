"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Coffee, Cake, Utensils, Sparkles } from "lucide-react";

export default function MenuShowcase({ onOpenBooking }: { onOpenBooking: () => void }) {
  const [activeCategory, setActiveCategory] = useState<"breakfast" | "bakery" | "dining" | "beverages">("breakfast");

  const categories = [
    { id: "breakfast", label: "Breakfast Menu", icon: Utensils, count: 9 },
    { id: "bakery", label: "In-House Bakery & Cakes", icon: Cake, count: 6 },
    { id: "dining", label: "Main Restaurant & Kids", icon: Sparkles, count: 6 },
    { id: "beverages", label: "Coffee & Refreshments", icon: Coffee, count: 6 },
  ];

  const menuItems = {
    breakfast: [
      {
        name: "Scrambled Eggs or Cheese Omelette",
        desc: "Farm fresh organic eggs, aged cheddar or mozzarella, served with toasted sourdough and herb butter.",
        tag: "Chef Signature",
        price: "4,500 RWF",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Artisan Breakfast Sausages",
        desc: "Tender seasoned beef or chicken sausages grilled to golden perfection with house glaze.",
        tag: "Protein Rich",
        price: "3,500 RWF",
        image: "/food-and-drinks-menu/Images/offline-fallback.svg",
      },
      {
        name: "Golden Cheese Potatoes",
        desc: "Crispy roasted potato cubes tossed with melted raclette cheese, garlic, and fresh rosemary.",
        tag: "Kids Favorite",
        price: "4,000 RWF",
        image: "https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Brioche French Toast",
        desc: "Thick sliced brioche soaked in cinnamon vanilla custard, drizzled with acacia honey and fresh berries.",
        tag: "Sweet Classic",
        price: "5,000 RWF",
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Vegetarian Spaghetti Pomodoro",
        desc: "Al dente pasta simmered in roasted Italian plum tomato sauce, virgin olive oil, and fresh basil.",
        tag: "Vegetarian",
        price: "5,500 RWF",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Handmade Crepes & Cupcakes",
        desc: "Thin French crepes folded with Nutella or strawberry compote, accompanied by vanilla cupcakes.",
        tag: "House Made",
        price: "3,500 RWF",
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Fresh Seasonal Fruit Platter",
        desc: "Rwanda's finest sweet papaya, passion fruit, pineapple, and mango slices garnished with fresh mint.",
        tag: "100% Natural",
        price: "3,000 RWF",
        image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Specialty Rwandan Coffee / Spiced Tea",
        desc: "Single-origin Arabica pour-over or authentic African spiced tea infused with ginger and cardamom.",
        tag: "Hot Brew",
        price: "2,500 RWF",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Cold-Pressed Fresh Juices",
        desc: "Daily extracted pure orange, passion fruit, watermelon, and tropical blended juices with zero additives.",
        tag: "Zero Sugar Added",
        price: "3,000 RWF",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80",
      },
    ],
    bakery: [
    {
        "name": "2-Tier Cake Package",
        "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
        "tag": "2 Tiers",
        "price": "200,000 RWF",
        "image": "/sgc-bakery/Images/cakes/2-tier.webp"
    },
    {
        "name": "3-Tier Cake Package",
        "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
        "tag": "3 Tiers",
        "price": "380,000 RWF",
        "image": "/sgc-bakery/Images/cakes/3-tier.webp"
    },
    {
        "name": "4-Tier Cake Package",
        "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
        "tag": "4 Tiers",
        "price": "500,000 RWF",
        "image": "/sgc-bakery/Images/cakes/4-tier.webp"
    },
    {
        "name": "5-Tier Cake Package",
        "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
        "tag": "5 Tiers",
        "price": "650,000 RWF",
        "image": "/sgc-bakery/Images/cakes/5-tier.webp"
    },
    {
        "name": "6-Tier Cake Package",
        "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
        "tag": "6 Tiers",
        "price": "750,000 RWF",
        "image": "/sgc-bakery/Images/cakes/6-tier.webp"
    },
    {
        "name": "7-Tier Cake Package",
        "desc": "A celebration centerpiece for your wedding. Discuss flavors, colors and finishing details with our bakery team.",
        "tag": "7 Tiers",
        "price": "900,000 RWF",
        "image": "/sgc-bakery/Images/cakes/7-tier.webp"
    }
],
    dining: [
      {
        name: "Stone-Baked Spiderman Margherita Pizza",
        desc: "Hand-stretched artisan dough, fresh San Marzano tomato sauce, mozzarella fior di latte, and basil.",
        tag: "Bestseller",
        price: "8,500 RWF",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Crispy Chicken Tenders & Golden Fries",
        desc: "Tender breast strips crumbed in cornflakes, served with garlic herb dip and ketchup.",
        tag: "Kids Favorite",
        price: "6,000 RWF",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Beef Sliders Trio with Cheddar",
        desc: "Three mini Angus beef burgers on brioche buns with melted cheddar and caramelized onions.",
        tag: "Family Share",
        price: "7,500 RWF",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Caramel Popcorn & Carnival Cotton Candy",
        desc: "Warm freshly popped sweet corn and fluffy pink strawberry cotton candy on a stick.",
        tag: "Carnival Treat",
        price: "2,000 RWF",
        image: "https://images.unsplash.com/photo-1585647347384-2593bc35786b?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Italian Artisan Gelato Scoops",
        desc: "Smooth creamy gelato available in vanilla bean, dark chocolate, strawberry, and pistachio.",
        tag: "Chilled Bliss",
        price: "3,000 RWF",
        image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Loaded Cheesy Nachos Platter",
        desc: "Crispy tortilla chips smothered in warm queso sauce, guacamole, salsa, and jalapenos.",
        tag: "Parent Lounge Share",
        price: "7,000 RWF",
        image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=600&q=80",
      },
    ],
    beverages: [
      {
        name: "Signature Eucalyptus House Cooler",
        desc: "Our famed house special praised by local guides: infused eucalyptus herbal reduction with lime and mint.",
        tag: "House Highlight",
        price: "3,500 RWF",
        image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Espresso & Cappuccino Barista Roast",
        desc: "Freshly roasted Rwandan high-altitude beans prepared by our certified on-site barista.",
        tag: "Barista Special",
        price: "3,000 RWF",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Oreo & Strawberry Gourmet Milkshakes",
        desc: "Thick premium ice cream blended with crushed cookies, topped with whipped cream and cherry.",
        tag: "Kids Craving",
        price: "4,500 RWF",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Iced Caramel Macchiato",
        desc: "Double espresso poured over ice, silky cold milk, and layered sweet caramel sauce.",
        tag: "Iced Refresher",
        price: "4,000 RWF",
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Tropical Sunrise Passion Punch",
        desc: "Freshly blended passion fruit, pineapple, and splash of grenadine served with crushed ice.",
        tag: "Natural Fruit",
        price: "3,500 RWF",
        image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80",
      },
      {
        name: "Mineral Water & Sodas",
        desc: "Chilled sparkling or still mineral water, Coca-Cola, Fanta, Sprite, and tonic.",
        tag: "Classic Refresh",
        price: "1,500 RWF",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
      },
    ],
  };

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-[#080d1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#ffb703]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                IN-HOUSE BAKERY &amp; RESTAURANT
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
              Culinary Delights &amp; <span className="italic font-light text-[#3460f0]">Specialty Coffee</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-light max-w-2xl">
              Freshly baked custom birthday cakes, hearty family breakfasts, hand-tossed pizzas,
              and our renowned eucalyptus refreshments praised by Kigali parents.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end gap-3">
            <Link
              href="/food-and-drinks-menu"
              className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white transition-all shadow-lg shadow-[#3460f0]/30"
            >
              <Utensils className="w-4 h-4 text-[#ffb703]" />
              <span>Full Food &amp; Drinks Menu →</span>
            </Link>
            <Link
              href="/sgc-bakery"
              className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full bg-[#ffb703] hover:bg-amber-400 text-slate-950 transition-all shadow-lg shadow-amber-500/20"
            >
              <Cake className="w-4 h-4 text-slate-950" />
              <span>Full Bakery Menu →</span>
            </Link>
          </div>
        </div>

        {/* TWO PRIMARY TAGS UNDER [Food & Bakery] */}
        <div className="mb-10 p-2.5 rounded-3xl bg-gradient-to-r from-[#0c1326] via-[#101c3b] to-[#0c1326] border border-white/10 shadow-2xl">
          <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400 px-3 pt-1 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3460f0] animate-pulse" />
            <span>Select Digital Menu Category:</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Tag 1: Food & Drinks Menu */}
            <Link
              href="/food-and-drinks-menu"
              className="group relative flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#3460f0]/15 via-white/5 to-transparent border border-[#3460f0]/40 hover:border-[#3460f0] hover:bg-[#3460f0]/20 transition-all duration-300 card-luxury-hover"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#3460f0] text-white flex items-center justify-center text-xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform shrink-0">
                  🍽️
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#3460f0] transition-colors">
                      Food &amp; Drinks Menu
                    </h3>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-[#3460f0] text-white">
                      60+ Items
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Specials, grilled meats, brochettes, pizzas, burgers, mojitos &amp; coffees
                  </p>
                </div>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#3460f0] flex items-center justify-center text-white text-xs transition-colors shrink-0 ml-2">
                →
              </span>
            </Link>

            {/* Tag 2: Bakery Menu */}
            <Link
              href="/sgc-bakery"
              className="group relative flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#ffb703]/15 via-white/5 to-transparent border border-[#ffb703]/40 hover:border-[#ffb703] hover:bg-[#ffb703]/20 transition-all duration-300 card-luxury-hover"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#ffb703] text-slate-950 flex items-center justify-center text-xl shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform shrink-0">
                  🥖
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#ffb703] transition-colors">
                      Bakery Menu
                    </h3>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-[#ffb703] text-slate-950">
                      12 Cakes
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Wedding cake packages and cakes for other parties
                  </p>
                </div>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#ffb703] group-hover:text-slate-950 flex items-center justify-center text-white text-xs transition-colors shrink-0 ml-2">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Filter Tabs for Quick Preview */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-[#0c1326] border border-white/10 mb-12 max-w-3xl">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as typeof activeCategory)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#3460f0] text-white shadow-md shadow-[#3460f0]/30 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#ffb703]" : "text-slate-400"}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-white/5 text-slate-400"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems[activeCategory].map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl overflow-hidden bg-[#0c1326]/80 backdrop-blur-md border border-white/10 hover:border-[#3460f0]/50 transition-all duration-300 hover:translate-y-[-4px] flex flex-col justify-between"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1326] via-transparent to-black/20" />
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#ffb703] border border-white/15">
                  {item.tag}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-white tracking-tight leading-snug group-hover:text-blue-200 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="font-serif text-base font-bold text-[#ffb703] tracking-wide">
                    {item.price}
                  </span>
                  <button
                    onClick={onOpenBooking}
                    className="text-xs font-semibold text-[#3460f0] group-hover:text-white flex items-center gap-1 hover:underline"
                  >
                    <span>Reserve Dish</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Parent Eucalyptus & Relaxation Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0c1326] via-[#101c3b] to-[#0c1326] border border-[#3460f0]/30 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-[#ffb703]">
              Specialty House Experience
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Signature Eucalyptus Refreshment &amp; Peaceful Lounge
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-light">
              &quot;The eucalyptus drinks and serene parent seats are unlike any other kids center in Rwanda.&quot;
              Savor pure peace of mind while your children create core childhood memories in view.
            </p>
          </div>
          <a
            href="https://wa.me/250789754718?text=Hello!%20I%20would%20like%20to%20order%20food/cake%20from%20Spiderman%20Game%20Center."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-full bg-[#ffb703] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
          >
            WhatsApp Food Orders
          </a>
        </div>
      </div>
    </section>
  );
}
