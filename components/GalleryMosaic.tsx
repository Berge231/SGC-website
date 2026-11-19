'use client';

import { useRef, useState } from 'react';
import type { Tile } from '@/lib/gallery';

export function mediaPath(id: string, thumbnail = false) {
    return `/api/gallery/media?id=${encodeURIComponent(id)}${thumbnail ? '&thumbnail=1' : ''}`;
}

export default function GalleryMosaic({items}: {items: Tile[]}) {
    const batches = new Map<string, Tile[]>();
    for (const item of items) {
        const id = item.batchId || 'previous';
        if (!batches.has(id)) batches.set(id, []);
        batches.get(id)!.push(item);
    }
    if (!items.length) return <p className="system-card">No photos or videos to show yet.</p>;
    return <div className="space-y-10">{[...batches.entries()]
        .sort((a, b) => (b[1][0].batchCreated || 0) - (a[1][0].batchCreated || 0))
        .map(([id, tiles]) => <section key={id}>
            <h2>{tiles[0].batchTitle || 'Previous activities'}</h2>
            <Mosaic items={tiles}/>
        </section>)}</div>;
}

function Mosaic({items}: {items: Tile[]}) {
    const [active, setActive] = useState<Tile | null>(null);
    const dialog = useRef<HTMLDialogElement>(null);
    if (!items.length) return <p className="system-card">No photos or videos to show yet.</p>;
    return <>
        <div className="gallery-mosaic">
            {items.map((item, index) => <button key={item.id} type="button"
                className={`gallery-tile gallery-${item.size}`}
                aria-label={item.caption || `Open ${item.mime.startsWith('video/') ? 'video' : 'photo'} ${index + 1}`}
                onClick={() => { setActive(item); dialog.current?.showModal(); }}>
                <GalleryCover item={item}/>
            </button>)}
        </div>
        <dialog ref={dialog} className="gallery-viewer" onClose={() => setActive(null)} aria-label="Gallery media">
            <form method="dialog"><button className="system-button mb-3">Close</button></form>
            {active && <>
                {active.mime.startsWith('video/')
                    ? <video controls playsInline preload="metadata" src={mediaPath(active.id)} aria-label={active.caption || 'Gallery video'}/>
                    // eslint-disable-next-line @next/next/no-img-element
                    : <img src={mediaPath(active.id)} alt={active.caption || 'Spiderman Game Center gallery photo'}/>}
                {active.caption && <p className="mt-3 whitespace-pre-wrap">{active.caption}</p>}
                {active.link && <a className="system-link" href={active.link} target="_blank" rel="noreferrer">View on Instagram</a>}
            </>}
        </dialog>
    </>;
}

export function GalleryCover({item}: {item: Tile}) {
    const video = item.mime.startsWith('video/');
    return <>
        {(!video || item.thumbnail) &&
            // eslint-disable-next-line @next/next/no-img-element
            <img loading="lazy" decoding="async" src={mediaPath(item.id, video)} alt=""/>}
        {video && <span className="gallery-play" aria-hidden="true">▶</span>}
    </>;
}
