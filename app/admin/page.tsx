import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { records, db } from '@/lib/store.mjs';
import SystemShell from '@/components/SystemShell';
import RequestList, { type RecordRow } from '@/components/RequestList';
export default async function AdminPage({ searchParams }: {
    searchParams: Promise<{
        status?: string;
    }>;
}) {
    const user = await requireUser(true);
    const data = (await records(user));
    const { status } = await searchParams;
    const orders = data.orders as unknown as RecordRow[], bookings = data.bookings as unknown as RecordRow[];
    const customers = (await db().prepare("SELECT COUNT(*) AS n FROM users WHERE role='customer'").get());
    const completed = (await db().prepare("SELECT COALESCE(SUM(total),0) AS n FROM orders WHERE status='completed'").get());
    const pending = (await db().prepare("SELECT (SELECT COUNT(*) FROM orders WHERE status='pending')+(SELECT COUNT(*) FROM bookings WHERE status='pending') AS n").get());
    const log = (await db().prepare('SELECT a.*,u.name FROM activity_log a JOIN users u ON u.id=a.actor_id ORDER BY a.id DESC LIMIT 12').all()) as Record<string, string | number>[];
    return <SystemShell title="Operations dashboard" description="Review customer requests, update progress, and maintain the catalog. Confirm availability with staff before approving a booking."><div className="system-grid mb-8">{[['Customers', customers?.n], ['Pending requests', pending?.n], ['Completed order value', `${Number(completed?.n).toLocaleString()} RWF`]].map(([label, value]) => <div className="system-card" key={String(label)}><p className="text-slate-400 text-sm">{String(label)}</p><p className="text-3xl text-amber-300 mt-3">{String(value)}</p></div>)}</div><div className="flex gap-4 mb-8 flex-wrap"><Link className="system-button" href="/admin/catalog">Manage catalog</Link><Link className="system-button" href="/admin/gallery">Manage gallery</Link><Link className="system-button" href="/admin/events">Manage parties &amp; events</Link><Link className="system-link" href="/admin">All requests</Link><Link className="system-link" href="/admin?status=pending">Pending only</Link></div><div className="system-grid"><section><h2>Bookings</h2><RequestList kind="booking" admin rows={bookings.filter(r => !status || r.status === status)}/></section><section><h2>Orders</h2><RequestList kind="order" admin rows={orders.filter(r => !status || r.status === status)}/></section></div><section className="mt-10"><h2>Recent staff activity</h2><div className="system-card space-y-3">{log.length ? log.map(row => <p key={String(row.id)} className="text-xs text-slate-300">{String(row.created_at)} UTC · {String(row.name)} · {String(row.action)} · {String(row.record_id)} · {String(row.details)}</p>) : <p>No updates yet.</p>}</div></section></SystemShell>;
}
