import { randomUUID } from 'node:crypto';
import { currentUser } from '@/lib/auth';
import { db } from '@/lib/store.mjs';
import { homeEvents } from '@/lib/homeEvents';
export async function GET() {
    const admin = (await currentUser())?.role === 'admin';
    const rows = (await homeEvents()).filter(row => !row.hidden);
    return Response.json({ packages: rows.filter(row => row.kind === 'package'),
        events: rows.filter(row => row.kind === 'event'), admin }, { headers: { 'Cache-Control': 'private, no-store' } });
}
export async function POST(request: Request) {
    if ((await currentUser())?.role !== 'admin' || request.headers.get('origin') !== new URL(request.url).origin)
        return Response.json({ error: 'Administrator access required.' }, { status: 403 });
    try {
        const body = await request.text();
        if (body.length > 20000)
            throw new Error('Event details are too long.');
        const input = JSON.parse(body);
        if (!['package', 'event'].includes(input.kind))
            throw new Error('Invalid section.');
        const keys = input.kind === 'package' ? ['name', 'subtitle', 'price', 'badge'] : ['title', 'date', 'desc', 'image', 'tag'];
        const content: Record<string, unknown> = { hidden: input.hidden === true };
        for (const key of keys) {
            if (typeof input[key] !== 'string' || !input[key].trim() || input[key].length > 2000)
                throw new Error('Complete all event details.');
            content[key] = input[key].trim();
        }
        if (input.kind === 'event' && !(String(content.image).startsWith('/Images/') ||
            /^https:\/\/images\.unsplash\.com\//.test(String(content.image))))
            throw new Error('Use an image path under /Images/ or an images.unsplash.com URL.');
        if (input.kind === 'package') {
            if (!Array.isArray(input.features) || input.features.length > 30 ||
                input.features.some((value: unknown) => typeof value !== 'string' || !value.trim() || value.length > 500))
                throw new Error('Enter valid package features.');
            content.features = input.features;
            content.featured = input.featured === true;
            content.badgeBg = 'bg-slate-200 text-slate-800';
        }
        (await homeEvents());
        const id = typeof input.id === 'string' ? input.id : randomUUID();
        const existing = (await db().prepare('SELECT kind FROM home_events WHERE id=?').get(id));
        if (existing && existing.kind !== input.kind)
            throw new Error('Invalid section.');
        (await db().prepare('INSERT INTO home_events VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET content=excluded.content')
            .run(id, input.kind, JSON.stringify(content), Date.now()));
        return Response.json({ ok: true });
    }
    catch (error) {
        return Response.json({ error: error instanceof Error ? error.message : 'Unable to save.' }, { status: 400 });
    }
}
