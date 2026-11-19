import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import SystemShell from '@/components/SystemShell';
import SystemForm from '@/components/SystemForm';
export default async function LoginPage({ searchParams }: {
    searchParams: Promise<{
        next?: string;
    }>;
}) {
    const next = (await searchParams).next === '/checkout' ? '/checkout' : '';
    if (await currentUser())
        redirect('/account');
    return <SystemShell title="Welcome back" description="Sign in to view your bookings, orders, and updates from our team."><div className="system-card max-w-lg"><SystemForm endpoint="login" label="Sign in"><input type="hidden" name="next" value={next}/><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254}/></label><label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={128}/></label></SystemForm><p className="mt-5 text-sm text-slate-400">New here? <Link className="text-amber-300" href={next ? "/register?next=/checkout" : "/register"}>Create an account</Link></p><p className="mt-3 text-xs text-slate-400">Forgot your password? Contact the center for an identity-checked account recovery. Email reset is not enabled for the local submission.</p></div></SystemShell>;
}
