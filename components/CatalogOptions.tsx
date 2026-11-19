'use client';
import { useState } from 'react';
export default function CatalogOptions({ kind, initial }: {
    kind: 'portions' | 'inclusions';
    initial: {
        label?: string;
        price?: number;
        name?: string;
        quantity?: number;
    }[];
}) {
    const [rows, setRows] = useState(initial);
    const portions = kind === 'portions';
    return <fieldset className="space-y-3 border border-white/15 rounded-xl p-4"><legend className="text-sm text-amber-200 px-2">{portions ? 'Portion options' : 'Package extras'}</legend><input type="hidden" name={kind} value={JSON.stringify(rows)}/><p className="text-xs text-slate-400">{portions ? 'Leave empty for one standard price. Each portion needs a name and a price in RWF.' : 'Optional items included with each cake package.'}</p>{rows.map((row, index) => <div className="grid grid-cols-[1fr_100px_auto] gap-2 items-end" key={index}><label>{portions ? 'Portion name' : 'Extra name'}<input value={(portions ? row.label : row.name) || ''} required maxLength={80} onChange={e => setRows(current => current.map((r, i) => i === index ? { ...r, [portions ? 'label' : 'name']: e.target.value } : r))}/></label><label>{portions ? 'Price (RWF)' : 'Quantity'}<input type="number" required min="1" max={portions ? 10000000 : 1000} value={(portions ? row.price : row.quantity) || ''} onChange={e => setRows(current => current.map((r, i) => i === index ? { ...r, [portions ? 'price' : 'quantity']: Number(e.target.value) } : r))}/></label><button type="button" aria-label={`Remove ${portions ? 'portion' : 'extra'} ${index + 1}`} className="p-2 text-rose-300" onClick={() => setRows(current => current.filter((_, i) => i !== index))}>✕</button></div>)}<button type="button" disabled={rows.length >= 10} className="system-link text-sm" onClick={() => setRows(current => [...current, portions ? { label: '', price: 0 } : { name: '', quantity: 1 }])}>+ Add {portions ? 'portion' : 'package extra'}</button></fieldset>;
}
