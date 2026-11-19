import 'server-only';
import {db} from './store.mjs';
import {defaultPackages, defaultEvents, type PartyPackage, type SeasonalEvent} from '@/data/homeEvents';

export function homeEvents() {
    const connection = db();
    const seed = connection.prepare('INSERT OR IGNORE INTO home_events VALUES(?,?,?,?)');
    defaultPackages.forEach((item, index) => seed.run('package-' + index, 'package', JSON.stringify(item), -index));
    defaultEvents.forEach((item, index) => seed.run('event-' + index, 'event', JSON.stringify(item), -index));
    const rows = connection.prepare('SELECT * FROM home_events ORDER BY created_at DESC,id DESC').all() as {
        id: string; kind: string; content: string;
    }[];
    return rows.map(row => ({id: row.id, kind: row.kind, ...JSON.parse(row.content)})) as
        ((PartyPackage | SeasonalEvent) & {id: string; kind: string; hidden?: boolean})[];
}
