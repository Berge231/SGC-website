import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { backupSqlite } from '../lib/database.mjs';
const folder=resolve('storage/backups');
mkdirSync(folder,{recursive:true});
const file=resolve(folder,`sgc-${new Date().toISOString().replaceAll(':','-').replaceAll('.','-')}.sqlite`);
await backupSqlite(file);
console.log(`Consistent database backup saved to ${file}. Keep it private; it may contain customer information.`);
