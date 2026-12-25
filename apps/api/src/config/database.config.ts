import type { DataSourceOptions } from 'typeorm';

const LOOPBACK_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

/** Connection options shared by the API and the migration CLI. */
export function databaseOptions(url: string) {
  return {
    type: 'mysql',
    url,
    // Migrations own the schema.
    synchronize: false,
    timezone: 'Z',
    // Keep DATE columns as YYYY-MM-DD instead of shifting them through a timezone.
    dateStrings: ['DATE'],
    extra: {
      // MySQL 8's default login needs this without TLS. Safe on loopback only: a remote
      // database must use TLS.
      allowPublicKeyRetrieval: LOOPBACK_HOSTS.includes(new URL(url).hostname),
    },
  } satisfies DataSourceOptions;
}
