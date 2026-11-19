import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { spawn } from 'node:child_process';
const file = resolve('demo/sgc.sqlite');
if (!existsSync(file)) throw new Error('Run npm run demo:package first, or extract the supplied demo folder.');
const child = spawn(process.execPath, [resolve('node_modules/next/dist/bin/next'), 'dev', '--webpack'], {
    stdio: 'inherit', env: { ...process.env, DATABASE_PATH: file },
});
child.on('exit', code => process.exit(code ?? 1));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
