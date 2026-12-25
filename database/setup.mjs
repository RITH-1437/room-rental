// One-time local setup: prints the SQL that creates the database and the app's MySQL user, with
// the password taken from DATABASE_URL in .env. Pipe it into a MySQL admin session:
//   node database/setup.mjs | sudo mysql
import { resolve } from 'node:path';

if (process.stdout.isTTY) {
  console.error('The output contains your database password. Pipe it into MySQL instead:');
  console.error('  node database/setup.mjs | sudo mysql');
  process.exit(1);
}

process.loadEnvFile(resolve(import.meta.dirname, '../.env'));
const url = new URL(process.env.DATABASE_URL);
if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) {
  throw new Error('This script only sets up a local database.');
}

const text = (value) => `'${value.replaceAll('\\', '\\\\').replaceAll("'", "''")}'`;
const name = (value) => `\`${value.replaceAll('`', '``')}\``;

const database = name(decodeURIComponent(url.pathname.slice(1)));
const user = `${text(decodeURIComponent(url.username))}@'localhost'`;

console.log(`CREATE DATABASE IF NOT EXISTS ${database}
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE USER IF NOT EXISTS ${user};
ALTER USER ${user} IDENTIFIED BY ${text(decodeURIComponent(url.password))};
GRANT ALL PRIVILEGES ON ${database}.* TO ${user};`);
