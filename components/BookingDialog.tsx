'use client';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
export default function BookingDialog({ isOpen, onClose, apartment = false }: {
    isOpen: boolean;
    onClose: () => void;
    apartment?: boolean;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    useEffect(() => { const el = dialog.current; if (!el)
        return; if (isOpen) {
        const previous = document.activeElement as HTMLElement | null;
        el.showModal();
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { el.close(); document.body.style.overflow = overflow; previous?.focus(); };
    } el.close(); }, [isOpen]);
    return <dialog ref={dialog} onCancel={onClose} onClick={e => { if (e.target === e.currentTarget)
        onClose(); }} className="booking-dialog" aria-labelledby={apartment ? 'stay-dialog-title' : 'event-dialog-title'}><div className="p-7 sm:p-9"><button type="button" onClick={onClose} aria-label="Close booking dialog" className="float-right p-2">✕</button><p className="system-eyebrow">Spiderman Game Center</p><h2 id={apartment ? 'stay-dialog-title' : 'event-dialog-title'} className="text-2xl font-serif mb-4">{apartment ? 'Plan your stay' : 'Plan your celebration'}</h2><p className="text-sm text-slate-300 mb-6">Sign in or create an account to save your request and track staff updates. Our team reviews availability before confirming your booking.</p><Link className="system-button" href={apartment ? '/book?kind=apartment' : '/book'}>Continue to booking</Link><p className="text-xs text-slate-400 mt-5">No payment is required to send a request.</p></div></dialog>;
}
