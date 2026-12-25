// Runs `next dev` or `next start` on WEB_PORT from the root .env.
import { createRequire } from 'node:module';
import { rootEnv } from './root-env.mjs';

const require = createRequire(import.meta.url);

process.argv.push('--port', rootEnv('WEB_PORT', '3000'));
require('next/dist/bin/next');
