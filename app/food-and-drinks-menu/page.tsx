import FoodMenu from '@/components/FoodMenu';
import { catalog } from '@/lib/store.mjs';
import { FOOD_AND_DRINKS_CATEGORIES, type MenuItem } from '@/data/foodDrinksData';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default async function Page({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
    const { category } = await searchParams;
    const initialCategory = FOOD_AND_DRINKS_CATEGORIES.find(({ key }) => key === category)?.key ?? 'all';
    return <FoodMenu key={initialCategory} items={(await catalog('food')) as MenuItem[]} initialCategory={initialCategory}/>;
}
