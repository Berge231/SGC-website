'use client';
import { useEffect, useRef } from 'react';
export default function CartDialog({ children, onClose, title }: {
    children: React.ReactNode;
    onClose: () => void;
    title: string;
}) {
    const ref = useRef<HTMLDialogElement>(null);
    useEffect(() => { const dialog = ref.current; if (!dialog)
        return; const previous = document.activeElement as HTMLElement | null, overflow = document.body.style.overflow; dialog.showModal(); document.body.style.overflow = 'hidden'; return () => { dialog.close(); document.body.style.overflow = overflow; previous?.focus(); }; }, []);
    return <dialog ref={ref} onCancel={onClose} aria-label={title} className="cart-dialog"><div className="flex justify-end h-full" onClick={e => { if (e.currentTarget === e.target)
        onClose(); }}>{children}</div></dialog>;
}
