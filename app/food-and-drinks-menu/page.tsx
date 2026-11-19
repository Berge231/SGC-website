import FoodMenu from '@/components/FoodMenu';
import { catalog } from '@/lib/store.mjs';
import type { MenuItem } from '@/data/foodDrinksData';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default function Page(){ return <FoodMenu items={catalog('food') as MenuItem[]}/>; }
