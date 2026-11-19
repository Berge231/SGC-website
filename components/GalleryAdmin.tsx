'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import GalleryMosaic from './GalleryMosaic';
import type { Tile } from '@/lib/gallery';

type Result = {items?: Tile[]; batchId?: string; error?: string};
const tileSizes = ['small', 'medium', 'large', 'featured'] as const;

async function request(action: string, payload?: object): Promise<Result> {
    const response = await fetch(`/api/gallery/${action}`, payload === undefined ? undefined : {
        method: 'POST',
        ...(payload instanceof FormData ? { body: payload } : {
            headers: {'Content-Type': 'application/json'}, body: JSON.stringify(payload),
        }),
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'The gallery request failed. Try signing in again.');
    return result;
}

export default function GalleryAdmin({initial, initialDraft}: {
    initial: Tile[]; initialDraft: Tile[];
}) {
    const router = useRouter();
    const [library, setLibrary] = useState(initial);
    const [activityTitle, setActivityTitle] = useState('');
    const [draft, setDraft] = useState(initialDraft);
    const [permission, setPermission] = useState(false);
    const [preview, setPreview] = useState(false);
    const [dragged, setDragged] = useState<string>();
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [published, setPublished] = useState(false);

    async function run(work: () => Promise<void>) {
        setBusy(true);
        setMessage('');
        setPublished(false);
        try { await work(); }
        catch (error) { setMessage(error instanceof Error ? error.message : 'The gallery request failed.'); }
        finally { setBusy(false); }
    }

    function move(index: number, target: number) {
        if (index < 0 || target < 0 || target >= draft.length) return;
        const next = [...draft];
        next.splice(target, 0, ...next.splice(index, 1));
        setDraft(next);
    }

    function edit(id: string, update: Partial<Tile>) {
        setDraft(items => items.map(item => item.id === id ? {...item, ...update} : item));
    }

    return <div className="space-y-6">
        <p role="status" aria-live="polite">{busy ? 'Working…' : message}</p>
        <section className="system-card space-y-4">
            <h2>Upload photos and videos</h2><p>Choose files from your computer or phone. Select your uploads below, arrange the tiles, then preview and publish your gallery.</p>
            <label className="block">Activity title
                <input className="block w-full border rounded p-2" value={activityTitle} maxLength={120}
                    placeholder="For example, Family Fun Day" disabled={busy}
                    onChange={event => setActivityTitle(event.target.value)}/>
            </label>
            <label className="block">
                Upload JPEG, PNG, WebP or MP4 files (32 MB each)
                <input className="block max-w-full" type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4" disabled={busy}
                    onChange={event => {
                        const files = Array.from(event.currentTarget.files || []);
                        event.currentTarget.value = '';
                        if (!files.length) return;
                        run(async () => {
                            const batch = await request('batch', {title: activityTitle});
                            if (!batch.batchId) throw new Error('Could not create the activity.');
                            const errors: string[] = [];
                            for (const file of files) {
                                const form = new FormData();
                                form.set('media', file);
                                form.set('batchId', batch.batchId);
                                try { setLibrary((await request('upload', form)).items || []); }
                                catch (error) { errors.push(`${file.name}: ${(error as Error).message}`); }
                            }
                            setMessage(errors.length ? errors.join(' · ') : 'Uploads added to the private media library.');
                        });
                    }}/>
            </label>
            <GalleryMosaic items={library}/>
            {library.map((item, index) => {
                const selected = draft.some(tile => tile.id === item.id);
                return <div key={item.id} className="flex flex-wrap items-center gap-3">
                    <label><input type="checkbox" checked={selected} disabled={busy} onChange={() =>
                        setDraft(tiles => selected ? tiles.filter(tile => tile.id !== item.id) : [...tiles, item])}/>
                        {' '}{index + 1}. {item.batchTitle} · {item.caption.slice(0, 80) || (item.mime.startsWith('video/') ? 'Video' : 'Photo')}
                        {item.position >= 0 ? ' · Published' : ' · Private'}
                    </label>
                    {item.position >= 0 ? <button className="system-link" disabled={busy} onClick={() => run(async () => {
                        setLibrary((await request('unpublish', {id: item.id})).items || []);
                        setDraft(tiles => tiles.filter(tile => tile.id !== item.id));
                        setMessage('Removed from the public gallery.');
                    })}>Unpublish now</button> : <button className="system-link" disabled={busy} onClick={() => run(async () => {
                        setLibrary((await request('delete', {id: item.id})).items || []);
                        setDraft(tiles => tiles.filter(tile => tile.id !== item.id));
                    })}>Delete from library</button>}
                    {item.position < 0 && <label className="text-sm">Replace file
                        <input className="block max-w-full" type="file" disabled={busy} accept="image/jpeg,image/png,image/webp,video/mp4"
                            onChange={event => {
                                const file = event.currentTarget.files?.[0];
                                event.currentTarget.value = '';
                                if (!file) return;
                                run(async () => {
                                    const form = new FormData();
                                    form.set('id', item.id);
                                    form.set('media', file);
                                    const result = await request('replace', form);
                                    setLibrary(result.items || []);
                                    const media = result.items?.find(value => value.id === item.id);
                                    if (media) edit(item.id, {mime: media.mime, thumbnail: media.thumbnail});
                                    setMessage('File replaced. Reload the preview to see it.');
                                });
                            }}/>
                    </label>}
                </div>;
            })}
        </section>
        <section className="system-card space-y-4">
            <h2>Arrange and publish</h2>
            <p>Move items with the arrow buttons or drag their position labels. Publishing replaces the public layout with this selection.</p>
            {draft.map((item, index) => <fieldset key={item.id} disabled={busy} className="system-card space-y-3"
                onDragOver={event => event.preventDefault()} onDrop={event => {
                    event.preventDefault();
                    move(draft.findIndex(tile => tile.id === dragged), index);
                    setDragged(undefined);
                }}>
                <legend draggable={!busy} onDragStart={event => {
                    event.dataTransfer.setData('text/plain', item.id);
                    setDragged(item.id);
                }} onDragEnd={() => setDragged(undefined)} className="cursor-move">Position {index + 1}</legend>
                <div className="flex flex-wrap gap-3 items-center">
                    <button className="system-button" disabled={!index} onClick={() => move(index, index - 1)}>Move up</button>
                    <button className="system-button" disabled={index === draft.length - 1} onClick={() => move(index, index + 1)}>Move down</button>
                    <label>Tile size <select value={item.size} onChange={event => edit(item.id, {size: event.target.value as Tile['size']})}>
                        {tileSizes.map(size => <option key={size}>{size}</option>)}
                    </select></label>
                </div>
                <label className="block">Caption <textarea className="block w-full border rounded p-2" value={item.caption} maxLength={2200}
                    onChange={event => edit(item.id, {caption: event.target.value})}/></label>
                <label className="block">Instagram post link (optional) <input className="block w-full border rounded p-2" type="url" value={item.link}
                    onChange={event => edit(item.id, {link: event.target.value})}/></label>
            </fieldset>)}
            <button className="system-button" onClick={() => setPreview(value => !value)}>{preview ? 'Hide preview' : 'Preview mosaic'}</button>
            {preview && <GalleryMosaic items={draft}/>}
            <button className="system-button" disabled={busy} onClick={() => run(async () => {
                await request('draft', {items: draft});
                setMessage('Private draft saved.');
            })}>Save draft</button>
            <label className="block"><input type="checkbox" checked={permission} onChange={event => setPermission(event.target.checked)}/>{' '}
                I confirm we have permission to display all selected media publicly.</label>
            <button className="system-button" disabled={busy || !permission} onClick={() => run(async () => {
                const result = await request('publish', {permission, items: draft});
                setLibrary(result.items || []);
                setDraft((result.items || []).filter(item => item.position >= 0));
                setPermission(false);
                setMessage('Public gallery updated.');
                setPublished(true);
                router.refresh();
            })}>Publish gallery</button>
            <div role="status" aria-live="polite" className="space-y-3">
                <p>{busy ? 'Saving gallery…' : message}</p>
                {published && <Link href="/gallery" prefetch={false} className="system-button">View published gallery</Link>}
            </div>
        </section>
    </div>;
}
