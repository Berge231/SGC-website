'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
type Entry = {id?: string; kind: string; [key: string]: unknown};
export default function HomeEventsAdmin({entries}: {entries: Entry[]}) {
    const router = useRouter();
    const [editing, setEditing] = useState<Entry | null>(null);
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);
    function create(kind: string) {
        setEditing(kind === 'package'
            ? {kind, name:'', subtitle:'', price:'', badge:'', features:[], featured:false}
            : {kind, title:'', date:'', desc:'', image:'/Images/home.jpg', tag:''});
    }
    const fields = editing?.kind === 'package' ? ['name','subtitle','price','badge'] : ['title','date','desc','image','tag'];
    return <div className="space-y-6">
        <p>New seasonal events appear first. Hide an entry to remove it from the homepage.</p>
        <div className="flex flex-wrap gap-3">
            <button className="system-button" onClick={() => create('package')}>Add party package</button>
            <button className="system-button" onClick={() => create('event')}>Add seasonal event</button>
        </div>
        {['package','event'].map(kind => <section key={kind}>
            <h2>{kind === 'package' ? 'Parties & Celebrations' : 'Seasonal Calendar'}</h2>
            <div className="space-y-3">{entries.filter(item => item.kind === kind).map(item =>
                <div key={item.id} className="system-card flex justify-between gap-3">
                    <p>{String(item.name || item.title)} {item.hidden ? '· Hidden' : '· Visible'}</p>
                    <button className="system-link" onClick={() => {setEditing({...item}); setMessage('');}}>Edit</button>
                </div>)}</div>
        </section>)}
        {editing && <form className="system-card space-y-4" onSubmit={async event => {
            event.preventDefault();
            setBusy(true);
            setMessage('');
            try {
                const response = await fetch('/api/home-events', {method:'POST', headers:{'Content-Type':'application/json'},
                    body:JSON.stringify(editing)});
                const result = await response.json();
                if (!response.ok) throw new Error(result.error);
                setMessage('Saved to the homepage.');
                setEditing(null);
                router.refresh();
            } catch (error) { setMessage((error as Error).message); }
            finally { setBusy(false); }
        }}>
            <h2>{editing.id ? 'Edit entry' : 'New entry'}</h2>
            {fields.map(field => <label key={field} className="block capitalize">{field === 'desc' ? 'Description' : field}
                <input className="block w-full border rounded p-2" required maxLength={2000} value={String(editing[field] || '')}
                    onChange={event => setEditing({...editing, [field]:event.target.value})}/>
            </label>)}
            {editing.kind === 'package' && <>
                <label className="block">Features (one per line)<textarea className="block w-full border rounded p-2"
                    value={(editing.features as string[]).join('\n')} onChange={event =>
                        setEditing({...editing, features:event.target.value.split('\n')})}/></label>
                <label className="block"><input type="checkbox" checked={Boolean(editing.featured)} onChange={event =>
                    setEditing({...editing, featured:event.target.checked})}/> Featured package</label>
            </>}
            <label className="block"><input type="checkbox" checked={Boolean(editing.hidden)} onChange={event =>
                setEditing({...editing, hidden:event.target.checked})}/> Hide from homepage</label>
            <button className="system-button" disabled={busy}>{busy ? 'Saving…' : 'Save to homepage'}</button>
            <button type="button" className="system-link ml-4" onClick={() => setEditing(null)}>Cancel</button>
        </form>}
        <p role="status">{message}</p>
    </div>;
}
