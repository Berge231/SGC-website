import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { currentUser } from '@/lib/auth';
import { db, throttle, createCustomer, createSession, passwordMatches, digest, createOrder, quoteOrder, createBooking, changeStatus, saveProduct, catalog, records } from '@/lib/store.mjs';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request: NextRequest, { params }: {
    params: Promise<{
        resource: string;
    }>;
}) {
    const { resource } = await params;
    if (resource === 'catalog') {
        const kind = request.nextUrl.searchParams.get('kind');
        if (kind !== 'food' && kind !== 'bakery')
            return NextResponse.json({ error: 'Invalid catalog.' }, { status: 400 });
        return NextResponse.json({ items: (await catalog(kind)) });
    }
    const user = await currentUser();
    if (!user)
        return NextResponse.json({ error: 'Please sign in.' }, { status: 401 });
    if (resource === 'me')
        return NextResponse.json({ user });
    if (resource === 'records')
        return NextResponse.json((await records(user)), { headers: { 'Cache-Control': 'no-store' } });
    return NextResponse.json({ error: 'Not found.' }, { status: 404 });
}
export async function POST(request: NextRequest, { params }: {
    params: Promise<{
        resource: string;
    }>;
}) {
    // JSON mutations require same-origin browser requests; cross-origin forms cannot submit JSON.
    if (request.headers.get('origin') !== request.nextUrl.origin || !request.headers.get('content-type')?.includes('application/json'))
        return NextResponse.json({ error: 'Invalid request origin or content type.' }, { status: 403 });
    if (Number(request.headers.get('content-length') || 0) > 64000)
        return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
    try {
        const raw = await request.text();
        if (raw.length > 64000)
            return NextResponse.json({ error: 'Request too large.' }, { status: 413 });
        const input = JSON.parse(raw);
        if (!input || typeof input !== 'object' || Array.isArray(input))
            throw new Error('Invalid request.');
        const { resource } = await params;
        if (resource === 'register' || resource === 'login') {
            const email = typeof input.email === 'string' ? input.email.trim().toLowerCase().slice(0, 254) : '';
            // Shared bounded gate also limits attempts spread across many email addresses.
            (await throttle('auth-global', 200));
            (await throttle(`auth:${digest(email)}`));
            let id: string;
            if (resource === 'register')
                id = (await createCustomer(input));
            else {
                const row = (await db().prepare('SELECT id,password_hash FROM users WHERE email=?').get(email));
                const password = typeof input.password === 'string' ? input.password : '';
                if (!row || password.length > 128 || !passwordMatches(password, String(row.password_hash)))
                    throw new Error('Email or password is incorrect.');
                id = String(row.id);
            }
            const token = (await createSession(id));
            const jar = await cookies();
            jar.set('sgc_session', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' && process.env.COOKIE_SECURE !== 'false', path: '/', maxAge: 7 * 86400 });
            const user = (await db().prepare('SELECT role FROM users WHERE id=?').get(id));
            return NextResponse.json({ redirect: input.next === '/checkout' ? '/checkout' : user?.role === 'admin' ? '/admin' : '/account' });
        }
        const user = await currentUser();
        if (!user)
            return NextResponse.json({ error: 'Please sign in to save your request.', redirect: '/login' }, { status: 401 });
        if (resource === 'logout') {
            const jar = await cookies();
            const token = jar.get('sgc_session')?.value;
            if (token)
                (await db().prepare('DELETE FROM sessions WHERE token_hash=?').run(digest(token)));
            jar.delete('sgc_session');
            return NextResponse.json({ redirect: '/login' });
        }
        if (['status', 'product'].includes(resource) && user.role !== 'admin')
            return NextResponse.json({ error: 'Administrator access required.' }, { status: 403 });
        if (resource === 'quote')
            return NextResponse.json((await quoteOrder(input)));
        if (resource === 'orders')
            return NextResponse.json({ id: (await createOrder(user.id, input)), redirect: '/account?saved=order' }, { status: 201 });
        if (resource === 'bookings')
            return NextResponse.json({ id: (await createBooking(user.id, input)), redirect: '/account?saved=booking' }, { status: 201 });
        if (resource === 'status') {
            (await changeStatus(user, input.kind, input.id, input.status));
            return NextResponse.json({ ok: true });
        }
        if (resource === 'product') {
            const id = (await saveProduct(user, input));
            return NextResponse.json({ id, redirect: `/admin/catalog?kind=${input.kind}&edit=${id}&saved=1` });
        }
        return NextResponse.json({ error: 'Not found.' }, { status: 404 });
    }
    catch (error) {
        const message = error instanceof Error ? error.message : 'Unable to process request.';
        const expected = /must |Choose |Select |valid |Enter |Guests |Too many|Email or|Unable to register|unavailable|Quantity |Order total|status change|Product not found|Bakery categories|Use a local|Each portion|Portions |Check-out/.test(message);
        if (!expected)
            console.error('System request failed:', message);
        return NextResponse.json({ error: expected ? message : 'Unable to process request. Please try again.' }, { status: message.startsWith('Too many') ? 429 : 400 });
    }
}
