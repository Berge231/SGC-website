import { randomUUID } from 'node:crypto';
import SystemShell from '@/components/SystemShell';
import SystemForm from '@/components/SystemForm';
import { requireUser } from '@/lib/auth';
import { services, today } from '@/lib/store.mjs';
import Link from 'next/link';
export default async function BookPage({ searchParams }: {
    searchParams: Promise<{
        kind?: string;
    }>;
}) {
    await requireUser();
    const params = await searchParams;
    const kind = params.kind === 'apartment' ? 'apartment' : 'event';
    return <SystemShell title={kind === 'event' ? 'Plan your celebration' : 'Request an apartment stay'} description="Your request will be saved to your account. Our team will review availability before confirming. No payment is collected online."><div className="flex gap-4 mb-6"><Link className="system-link" href="/book?kind=event">Events & visits</Link><Link className="system-link" href="/book?kind=apartment">Apartment stays</Link></div><div className="system-card max-w-2xl"><SystemForm endpoint="bookings" label="Save booking request" key={kind}><input type="hidden" name="kind" value={kind}/><input type="hidden" name="requestKey" value={randomUUID()}/><label>{kind === 'apartment' ? 'Apartment type' : 'Package or activity'}<select name="service" required>{services[kind].map((s: string) => <option key={s}>{s}</option>)}</select></label><div className="system-grid"><label>{kind === 'apartment' ? 'Check-in' : 'Visit date'}<input name="startDate" type="date" min={today()} required/></label>{kind === 'apartment' && <label>Check-out<input name="endDate" type="date" min={today()} required/></label>}<label>Number of guests<input name="guests" type="number" min="1" max="500" defaultValue="2" required/></label></div><label>Notes and preferences<textarea name="notes" maxLength={2000} rows={4} placeholder="Event time, cake flavor, accessibility needs, or other requests"/></label><p className="text-xs text-slate-400">Pending requests do not reserve a room or time slot. Staff confirm availability and the final quote separately.</p></SystemForm></div></SystemShell>;
}
