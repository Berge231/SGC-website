import SystemForm from './SystemForm';
export type RecordRow = {
    id: string;
    name: string;
    email: string;
    status: string;
    created_at: string;
    notes: string;
    total?: number;
    kind?: string;
    service?: string;
    start_date?: string;
    end_date?: string;
    guests?: number;
    items?: {
        id: number;
        product_name: string;
        portion: string;
        unit_price: number;
        quantity: number;
        inclusions: string;
    }[];
};
const transitions: Record<string, Record<string, string[]>> = { order: { pending: ['confirmed', 'cancelled'], confirmed: ['preparing', 'cancelled'], preparing: ['ready', 'cancelled'], ready: ['completed', 'cancelled'] }, booking: { pending: ['confirmed', 'cancelled'], confirmed: ['completed', 'cancelled'] } };
export default function RequestList({ rows, kind, admin = false }: {
    rows: RecordRow[];
    kind: 'order' | 'booking';
    admin?: boolean;
}) {
    if (!rows.length)
        return <div className="system-card text-slate-400">No {kind === 'order' ? 'orders' : 'bookings'} yet.</div>;
    return <div className="space-y-4">{rows.map(r => <article className="system-card" key={r.id}><div className="flex justify-between gap-4 flex-wrap"><div><h3 className="font-semibold text-white">{kind === 'booking' ? r.service : `Order · ${Number(r.total).toLocaleString()} RWF`}</h3><p className="text-xs text-slate-400 break-all mt-2">Reference: {r.id}</p><p className="text-xs text-slate-400 mt-1">Created {r.created_at} UTC</p></div><span className={`system-badge status-${r.status}`}>{r.status}</span></div>{admin && <p className="mt-3 text-sm">{r.name} · {r.email}</p>}{kind === 'booking' && <p className="mt-4 text-sm">{r.start_date}{r.end_date ? ` → ${r.end_date}` : ''} · {r.guests} guests · {r.kind}</p>}{r.items && <ul className="mt-4 space-y-2 text-sm">{r.items.map(i => <li key={i.id}>{i.quantity} × {i.product_name}{i.portion ? ` (${i.portion})` : ''} · {(i.unit_price * i.quantity).toLocaleString()} RWF{JSON.parse(i.inclusions).length > 0 && <p className="text-xs text-slate-400">Per package: {JSON.parse(i.inclusions).map((extra: {
        name: string;
        quantity: number;
    }) => `${extra.name} × ${extra.quantity}`).join(', ')}</p>}</li>)}</ul>}{r.notes && <p className="mt-3 text-sm text-slate-300 whitespace-pre-wrap">{r.notes}</p>}{admin && transitions[kind][r.status]?.length > 0 && <SystemForm key={`${r.id}-${r.status}`} endpoint="status" label="Update status" className="mt-4"><input type="hidden" name="id" value={r.id}/><input type="hidden" name="kind" value={kind}/><label>Next status<select name="status">{transitions[kind][r.status].map(s => <option key={s}>{s}</option>)}</select></label></SystemForm>}{!admin && <a className="inline-block mt-4 system-link text-sm" href={`https://wa.me/250789754718?text=${encodeURIComponent(`Hello SGC, please help me with request ${r.id}.`)}`} target="_blank" rel="noopener noreferrer">Ask about this request on WhatsApp</a>}</article>)}</div>;
}
