import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Outside Catering | Spiderman Game Center",
  description: "Explore five buffet menus for weddings and parties from Spiderman Game Center in Masaka, Kigali.",
};

const gardenStarters = [
  "Mixed fresh garden salad with lettuce, onion, cucumber, carrot, and avocado",
  "Pasta salad",
  "Tuna salad",
];

const premiumSides = [
  "Spanish rice with cashew nuts and olives",
  "Steamed rice",
  "Garlic butter fingerling potatoes",
  "Traditional banana with peanut butter",
  "B&B-style fried cassava",
  "Peas with carrots",
  "Isombe",
  "Plantain (mizuzu)",
  "Goat with rice (mbuzi ya wali)",
  "Chips",
  "Chapati",
];

const premiumMains = [
  "Beef medallion with creamy pepper sauce",
  "B&B-style crumbed chicken",
  "Baked fish fillet with mushrooms or spinach",
];

const premiumDesserts = [
  "Fresh fruit topped with caramelized passion fruit",
  "Fruit tartlets",
  "Banana cake, lemon cake, and cupcakes",
  "Snacks",
];

const buffets = [
  {
    price: 7000,
    courses: [
      { name: "Starters", dishes: ["Two types of salad", "Vinaigrette dressing", "Cocktail sauce"] },
      {
        name: "Main dishes",
        dishes: [
          "Pilau rice",
          "White rice with vegetables",
          "Roast beef in brown sauce",
          "Grilled chicken",
          "Green banana with peas",
          "Mixed vegetables",
          "Cassava (umwumbati ugeretse) or sweet potato (ikijumba)",
          "Pumpkin (igihaza)",
        ],
      },
      { name: "Desserts", dishes: ["Fruit salad", "Two types of snacks"] },
    ],
  },
  {
    price: 10000,
    courses: [
      { name: "Starters", dishes: ["Four types of salad", "Vinaigrette dressing", "Cocktail sauce"] },
      {
        name: "Main dishes",
        dishes: [
          "Pilau rice",
          "White rice with vegetables",
          "Roast beef in brown sauce",
          "Chicken yassa or grilled chicken",
          "Fish fingers",
          "Mushroom soup",
          "Green banana with peas",
          "Sombe",
          "Plantain (mizuzu)",
          "Cassava (umwumbati ugeretse)",
          "Pumpkin (igihaza)",
          "Beans",
        ],
      },
      { name: "Desserts", dishes: ["Fruit salad", "Four types of snacks"] },
    ],
  },
  {
    price: 12000,
    courses: [
      { name: "Starters", dishes: ["Five types of salad", "Cocktail dressing", "French vinaigrette"] },
      {
        name: "Main dishes",
        dishes: [
          "Pilau rice",
          "Plain rice",
          "Grilled chicken with onion",
          "Fish fillet",
          "Beef brochette",
          "Goat with rice",
          "Plantain (mizuzu)",
          "Mixed vegetables (ratatouille)",
          "Beans",
          "Cassava (umwumbati)",
          "Pumpkin (igihaza)",
          "Red sauce",
        ],
      },
      { name: "Desserts", dishes: ["Five types of fruit", "Five types of snacks"] },
    ],
  },
  {
    price: 15000,
    courses: [
      { name: "Starters", dishes: gardenStarters },
      { name: "Bruschetta", dishes: ["Tuna bruschetta"] },
      { name: "Accompaniments", dishes: premiumSides },
      { name: "Main dishes", dishes: premiumMains },
      { name: "Desserts", dishes: premiumDesserts },
    ],
  },
  {
    price: 20000,
    courses: [
      { name: "Starters", dishes: gardenStarters },
      { name: "Bruschetta", dishes: ["Tuna bruschetta", "Guacamole bruschetta"] },
      { name: "Accompaniments", dishes: [...premiumSides, "Honey and cumin roasted pumpkin"] },
      { name: "Main dishes", dishes: premiumMains },
      { name: "Desserts", dishes: premiumDesserts },
    ],
  },
];

const formatPrice = (price: number) => `${price.toLocaleString("en-US")} RWF`;

export default function OutsideCateringPage() {
  return (
    <main className="min-h-screen bg-[#080d1a] text-slate-100">
      <header className="relative border-b border-white/10 bg-[#0c1326]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[url('/food-and-drinks-menu/Images/outside_catering.png')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a]/90 via-[#080d1a]/75 to-[#080d1a]/60" />
        </div>
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
          <Link href="/food-and-drinks-menu" className="text-sm font-semibold text-[#ffb703] hover:underline">
            ← Food &amp; Drinks Menu
          </Link>
          <h1 className="mt-6 font-serif text-4xl tracking-tight text-white sm:text-6xl">Outside Catering</h1>
          <p className="mt-3 text-slate-300">Buffet menus for weddings, parties, and other celebrations.</p>
          <nav aria-label="Buffet menus" className="mt-6 flex flex-wrap gap-2">
            {buffets.map(({ price }) => (
              <a key={price} href={`#buffet-${price}`} className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium hover:border-[#ffb703] hover:text-[#ffb703]">
                {formatPrice(price)}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-5 px-4 py-8 sm:px-6 lg:grid-cols-2">
        {buffets.map(({ price, courses }) => (
          <article key={price} id={`buffet-${price}`} className="scroll-mt-6 rounded-2xl border border-white/10 bg-[#0c1326] p-5 sm:p-7">
            <h2 className="font-serif text-3xl text-white">
              Buffet <span className="text-[#ffb703]">{formatPrice(price)}</span>
            </h2>
            <div className="mt-5 grid gap-5 border-t border-white/10 pt-5 sm:grid-cols-2">
              {courses.map(({ name, dishes }) => (
                <section key={name}>
                  <h3 className="font-semibold text-white">{name}</h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-slate-300 marker:text-[#ffb703]">
                    {dishes.map((dish) => <li key={dish}>{dish}</li>)}
                  </ul>
                </section>
              ))}
            </div>
            <a
              href={`https://wa.me/250787157798?text=${encodeURIComponent(`Hello Spiderman Game Center! I’d like to ask about the ${formatPrice(price)} outside catering buffet.`)}`}
              className="mt-6 inline-flex rounded-xl bg-[#ffb703] px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300"
              aria-label={`Ask about the ${formatPrice(price)} buffet on WhatsApp`}
            >
              Ask on WhatsApp
            </a>
          </article>
        ))}
      </div>
    </main>
  );
}
