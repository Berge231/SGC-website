import Link from 'next/link';
import { requireUser } from '@/lib/auth';
import { records } from '@/lib/store.mjs';
import RequestList, { type RecordRow } from '@/components/RequestList';
import SystemShell from '@/components/SystemShell';
export default async function AccountPage({ searchParams }: {
    searchParams: Promise<{
        saved?: string;
    }>;
}) {
    const user = await requireUser();
    const data = (await records({ ...user, role: 'customer' }));
    const params = await searchParams;
    return <SystemShell title={`Welcome, ${user.name}`} description="Track requests and orders saved to your account. Refresh this page to see the latest staff updates.">{params.saved && <p role="status" className="system-success mb-6">Your request was saved. Its status is pending until our team confirms.</p>}<div className="flex gap-3 flex-wrap mb-8"><Link href="/book" className="system-button">New booking</Link><Link href="/food-and-drinks-menu" className="system-link">Order food</Link><Link href="/sgc-bakery" className="system-link">Order a cake</Link></div><div className="system-grid"><section><h2>My bookings</h2><RequestList kind="booking" rows={data.bookings as unknown as RecordRow[]}/></section><section><h2>My orders</h2><RequestList kind="order" rows={data.orders as unknown as RecordRow[]}/></section></div></SystemShell>;
}
