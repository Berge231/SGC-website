import Link from 'next/link';
import { currentUser } from '@/lib/auth';
import SystemForm from './SystemForm';
export default async function SystemShell({ title, description, children }: {
    title: string;
    description: string;
    children: React.ReactNode;
}) {
    const user = await currentUser();
    return <div className="system-shell"><header className="system-header"><Link href="/" className="font-bold text-amber-300">SGC · Masaka</Link><nav aria-label="Account navigation"><Link href="/food-and-drinks-menu">Food</Link><Link href="/sgc-bakery">Cakes</Link><Link href="/gallery">Gallery</Link>{user ? <><Link href="/account">My account</Link><Link href="/book">New booking</Link>{user.role === 'admin' && <Link href="/admin">Admin</Link>}<SystemForm endpoint="logout" label="Sign out"/></> : <><Link href="/login">Sign in</Link><Link href="/register">Create account</Link></>}</nav></header><main className="system-main"><p className="system-eyebrow">Spiderman Game Center · Kigali</p><h1>{title}</h1><p className="system-description">{description}</p>{children}</main><footer className="system-footer">Prices in RWF. Requests are subject to staff confirmation. <Link href="/privacy">Privacy</Link> · <Link href="/">Back to website</Link></footer></div>;
}
