'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
type Line = {
    id: number;
    name: string;
    quantity: number;
    portion?: string;
};
export default function OrderCheckout({ items }: {
    items: Line[];
}) {
    const router = useRouter();
    return <button type="button" className="system-button w-full" disabled={!items.length} onClick={() => {
            try {
                sessionStorage.setItem('sgc_order_draft', JSON.stringify({ items, requestKey: crypto.randomUUID() }));
                router.push('/checkout');
            }
            catch {
                window.alert('Your browser blocked saving the cart. Enable session storage and retry.');
            }
        }}>Continue to secure checkout</button>;
}
export function CheckoutReview() {
    const [draft, setDraft] = useState<{
        items: Line[];
        requestKey: string;
    } | null>(null), [loaded, setLoaded] = useState(false), [error, setError] = useState(''), [pending, setPending] = useState(false);
    const [quote, setQuote] = useState<{
        items: {
            name: string;
            portion: string;
            price: number;
            quantity: number;
        }[];
        total: number;
    } | null>(null);
    const router = useRouter();
    // Load only on an explicit action so no browser storage is read during server rendering.
    if (!loaded)
        return <button className="system-button" disabled={pending} onClick={async () => { setPending(true); try {
            const saved = JSON.parse(sessionStorage.getItem('sgc_order_draft') || 'null');
            if (!saved?.items?.length)
                throw new Error('Your cart is empty. Choose items from a menu first.');
            const response = await fetch('/api/system/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(saved) });
            const result = await response.json();
            if (!response.ok)
                throw new Error(result.error);
            setQuote(result);
            setDraft(saved);
        }
        catch (error) {
            setError(error instanceof Error ? error.message : 'Unable to load cart.');
        } setLoaded(true); setPending(false); }}>{pending ? 'Checking prices…' : 'Review my saved cart'}</button>;
    if (!draft)
        return <p role="alert" className="system-error">{error || 'No saved cart found. Please return to a menu.'}</p>;
    return <form className="system-form" onSubmit={async (e) => { e.preventDefault(); if (pending)
        return; setPending(true); setError(''); const notes = new FormData(e.currentTarget).get('notes'); try {
        const response = await fetch('/api/system/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...draft, notes }) });
        const result = await response.json();
        if (!response.ok)
            throw new Error(result.error);
        sessionStorage.removeItem('sgc_order_draft');
        router.push(result.redirect);
        router.refresh();
    }
    catch (error) {
        setError(error instanceof Error ? error.message : 'Unable to save. Retry safely.');
        setPending(false);
    } }}><ul className="space-y-3">{quote?.items.map((i, index) => <li key={index}>{i.quantity} × {i.name}{i.portion ? ` (${i.portion})` : ''}<span className="block text-sm text-amber-300">{(i.price * i.quantity).toLocaleString()} RWF</span></li>)}</ul><p className="font-semibold text-amber-300">Current total: {quote?.total.toLocaleString()} RWF</p><p className="text-sm text-slate-400">Prices and availability are rechecked when you submit. Staff confirm preparation or cake details separately.</p><label>Pickup, event date, cake flavor, or other notes<textarea name="notes" rows={4} maxLength={2000}/></label>{error && <p role="alert" className="system-error">{error}</p>}<button className="system-button" disabled={pending}>{pending ? 'Saving order…' : 'Save order request'}</button></form>;
}
