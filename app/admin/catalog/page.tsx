import Link from 'next/link';
import CatalogOptions from '@/components/CatalogOptions';
import { requireUser } from '@/lib/auth';
import { catalog } from '@/lib/store.mjs';
import { FOOD_AND_DRINKS_CATEGORIES } from '@/data/foodDrinksData';
import SystemForm from '@/components/SystemForm';
import SystemShell from '@/components/SystemShell';
import type { CatalogProduct } from '@/lib/types';
export default async function CatalogPage({ searchParams }: {
    searchParams: Promise<{
        kind?: string;
        edit?: string;
        saved?: string;
    }>;
}) {
    await requireUser(true);
    const params = await searchParams, kind = params.kind === 'food' ? 'food' : 'bakery';
    const items = (await catalog(kind, true)) as CatalogProduct[];
    const item = items.find(p => String(p.id) === params.edit);
    const categories = kind === 'bakery' ? [{ key: 'wedding', label: 'Wedding Cakes' }, { key: 'other-parties', label: 'Other Parties Cakes' }] : FOOD_AND_DRINKS_CATEGORIES.filter(c => c.key !== 'all');
    return <SystemShell title="Catalog management" description="Changes are stored in the database and appear in the customer menus. Deactivate unavailable products without removing historical orders."><div className="flex gap-4 mb-6"><Link className="system-link" href="/admin">Dashboard</Link><Link className="system-link" href="/admin/catalog?kind=bakery">Cakes</Link><Link className="system-link" href="/admin/catalog?kind=food">Food & drinks</Link></div>{params.saved && <p className="system-success mb-5">Product saved.</p>}<div className="system-grid"><section className="system-card"><h2>{item ? 'Edit product' : 'Add product'}</h2><SystemForm key={`${kind}-${item?.id || 'new'}`} endpoint="product" label="Save product"><input type="hidden" name="id" value={item?.id || ''}/><input type="hidden" name="kind" value={kind}/><label>Product name<input name="name" defaultValue={item?.name || ''} required minLength={2} maxLength={120}/></label><label>Category<select name="category" defaultValue={item?.category || categories[0].key}>{categories.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}</select></label><label>Standard price (whole RWF)<input name="price" type="number" min="1" max="10000000" defaultValue={item?.price || ''} required/></label><label>Description<textarea name="description" defaultValue={item?.desc || ''} maxLength={1000}/></label><label>Local image path<input name="image" defaultValue={item?.img || ''} placeholder="/sgc-bakery/Images/cakes/2-tier.webp"/></label>{kind === 'food' ? <CatalogOptions kind="portions" initial={item?.portions || []}/> : <CatalogOptions kind="inclusions" initial={item?.inclusions || []}/>}<label className="flex gap-3 items-center"><input type="checkbox" name="active" defaultChecked={item ? item.active : true}/>Available to customers</label></SystemForm>{item && <Link className="system-link inline-block mt-5" href={`/admin/catalog?kind=${kind}`}>Add another product</Link>}</section><section><h2>{items.length} products</h2><div className="space-y-2">{items.map(p => <Link key={p.id} href={`/admin/catalog?kind=${kind}&edit=${p.id}`} className="system-card flex justify-between gap-3 text-sm"><span>{p.name}<span className="block text-xs text-slate-400">{p.categoryLabel} · {p.active ? 'Available' : 'Hidden'}</span></span><span className="text-amber-300">{Number(p.price).toLocaleString()} RWF</span></Link>)}</div></section></div></SystemShell>;
}
