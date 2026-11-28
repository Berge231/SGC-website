import HomePage from "@/components/HomePage";
import { catalog } from "@/lib/store.mjs";
import type { CatalogProduct } from "@/lib/types";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export default async function Page() {
  const [food, bakery] = await Promise.all([catalog("food"), catalog("bakery")]);
  const products = [...food, ...bakery] as CatalogProduct[];
  const menuItems = ["burgers", "specials", "coffee", "wedding"].flatMap((category) =>
    products.filter((product) => product.category === category).slice(0, 6)
  );

  return <HomePage menuItems={menuItems} />;
}
