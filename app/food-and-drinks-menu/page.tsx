import FoodMenu from '@/components/FoodMenu';
import { catalog } from '@/lib/store.mjs';
import type { MenuItem } from '@/data/foodDrinksData';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default async function Page() { return <FoodMenu items={(await catalog('food')) as MenuItem[]}/>; }
