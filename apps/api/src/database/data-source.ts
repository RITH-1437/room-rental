import { resolve } from 'node:path';
import { loadEnvFile } from 'node:process';
import { DataSource } from 'typeorm';
import { databaseOptions } from '../config/database.config.js';

// Used by the migration CLI and the seed script. The API connects through DatabaseModule.
if (!process.env.DATABASE_URL) {
  loadEnvFile(resolve(import.meta.dirname, '../../../../.env'));
}
const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set.');

export default new DataSource({
  ...databaseOptions(url),
  migrations: [resolve(import.meta.dirname, 'migrations/*.js')],
  // Lets migrations and seeds run whole .sql files.
  multipleStatements: true,
});
