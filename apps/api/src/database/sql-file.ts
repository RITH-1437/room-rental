import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const DATABASE_DIR = resolve(import.meta.dirname, '../../../../database');

/**
 * Reads a file from the root database/ folder without its CREATE DATABASE and USE statements, so
 * it runs against whichever database DATABASE_URL names.
 */
export async function readSqlFile(name: string): Promise<string> {
  const sql = await readFile(resolve(DATABASE_DIR, name), 'utf8');
  return sql.replace(/^(CREATE DATABASE|USE)\b[^;]*;/gm, '');
}
