import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseEnv } from 'node:util';

const file = resolve(import.meta.dirname, '../../../.env');
const values = existsSync(file) ? parseEnv(readFileSync(file, 'utf8')) : {};

/**
 * Reads one variable from the shell or the root .env. The rest of the file is
 * not loaded, so API secrets never reach the web process environment.
 * @param {string} name
 * @param {string} fallback
 * @returns {string}
 */
export function rootEnv(name, fallback) {
  return process.env[name] ?? values[name] ?? fallback;
}
