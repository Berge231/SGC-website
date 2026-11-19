import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import SystemShell from '@/components/SystemShell';
import SystemForm from '@/components/SystemForm';
export default async function RegisterPage({ searchParams }: {
    searchParams: Promise<{
        next?: string;
    }>;
}) {
    const next = (await searchParams).next === '/checkout' ? '/checkout' : '';
    if (await currentUser())
        redirect('/account');
    return <SystemShell title="Your next celebration starts here" description="Create an account to send requests and follow their progress."><div className="system-card max-w-lg"><SystemForm endpoint="register" label="Create account"><input type="hidden" name="next" value={next}/><label>Full name<input name="name" required minLength={2} maxLength={100} autoComplete="name"/></label><label>Email<input name="email" type="email" required autoComplete="email" maxLength={254}/></label><label>Phone / WhatsApp<input name="phone" type="tel" required minLength={7} maxLength={25} autoComplete="tel"/></label><label>Password<input name="password" type="password" required minLength={12} maxLength={128} autoComplete="new-password"/><span className="text-xs text-slate-400">Use at least 12 characters. Choose a password you do not use elsewhere.</span></label><p className="text-xs text-slate-400">We use your contact details to manage requests. Read our <Link href="/privacy" className="text-amber-300">privacy notice</Link>.</p></SystemForm><p className="mt-4 text-sm"><Link href={next ? "/login?next=/checkout" : "/login"}>Already registered? Sign in</Link></p></div></SystemShell>;
}
