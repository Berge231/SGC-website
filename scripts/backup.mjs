import { backup } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { db } from '../lib/store.mjs';
const folder=resolve('storage/backups');
mkdirSync(folder,{recursive:true});
const file=resolve(folder,`sgc-${new Date().toISOString().replaceAll(':','-').replaceAll('.','-')}.sqlite`);
await backup(db(),file);
console.log(`Consistent database backup saved to ${file}. Keep it private; it may contain customer information.`);
