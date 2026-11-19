import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { sessionUser } from './store.mjs';
export type User = {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'customer' | 'admin';
};
export async function currentUser(): Promise<User | null> {
    const jar = await cookies();
    return (await sessionUser(jar.get('sgc_session')?.value)) as User | null;
}
export async function requireUser(admin = false): Promise<User> {
    const user = await currentUser();
    if (!user)
        redirect('/login');
    if (admin && user.role !== 'admin')
        redirect('/account');
    return user;
}
