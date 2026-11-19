import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import SystemShell from '@/components/SystemShell';
import { CheckoutReview } from '@/components/OrderCheckout';
export default async function CheckoutPage() { if (!await currentUser())
    redirect('/login?next=/checkout'); return <SystemShell title="Review your order" description="Your order will be saved with a reference number and pending status. No payment is collected online."><div className="system-card max-w-2xl"><CheckoutReview /></div></SystemShell>; }
