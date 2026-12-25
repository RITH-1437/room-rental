import dataSource from './data-source.js';
import { readSqlFile } from './sql-file.js';

if (process.env.NODE_ENV === 'production') {
  throw new Error('Sample data must not be loaded in production.');
}

await dataSource.initialize();
try {
  const users: unknown[] = await dataSource.query('SELECT id FROM users LIMIT 1');
  if (users.length > 0) {
    console.log('Skipped: the database already has users.');
  } else {
    await dataSource.query(await readSqlFile('seed.sql'));
    console.log('Sample data loaded.');
  }
} finally {
  await dataSource.destroy();
}
