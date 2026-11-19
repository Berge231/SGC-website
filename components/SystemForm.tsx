'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function SystemForm({ endpoint, children, label = 'Save', className = '' }: {
    endpoint: string;
    children?: React.ReactNode;
    label?: string;
    className?: string;
}) {
    const [error, setError] = useState(''), [pending, setPending] = useState(false);
    const router = useRouter();
    return <form className={`system-form ${className}`} onSubmit={async (event) => {
            event.preventDefault();
            if (pending)
                return;
            setPending(true);
            setError('');
            const form = event.currentTarget;
            const input = Object.fromEntries(new FormData(form));
            try {
                const response = await fetch(`/api/system/${endpoint}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(input) });
                const result = await response.json();
                if (!response.ok)
                    throw new Error(result.error || 'Please try again.');
                if (result.redirect)
                    router.push(result.redirect);
                router.refresh();
            }
            catch (error) {
                setError(error instanceof Error ? error.message : 'Connection failed. Please retry.');
            }
            finally {
                setPending(false);
            }
        }}>{children}{error && <p role="alert" className="system-error">{error}</p>}<button className="system-button" disabled={pending}>{pending ? 'Saving…' : label}</button></form>;
}
