import BakeryMenu from '@/components/BakeryMenu';
import { catalog } from '@/lib/store.mjs';
import type { BakeryItem } from '@/data/bakeryData';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export default async function Page() { return <BakeryMenu items={(await catalog('bakery')) as BakeryItem[]}/>; }
