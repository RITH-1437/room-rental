import type { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import type { Env } from './env.validation.js';

const LOOPBACK_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

export function databaseConfig(config: ConfigService<Env, true>): TypeOrmModuleOptions {
  const url = config.get('DATABASE_URL', { infer: true });

  return {
    type: 'mysql',
    url,
    autoLoadEntities: true,
    // database/schema.sql owns the schema.
    synchronize: false,
    timezone: 'Z',
    // Keep DATE columns as YYYY-MM-DD instead of shifting them through a timezone.
    dateStrings: ['DATE'],
    extra: {
      // MySQL 8's default login needs this without TLS. Safe on loopback only: a remote
      // database must use TLS.
      allowPublicKeyRetrieval: LOOPBACK_HOSTS.includes(new URL(url).hostname),
    },
  };
}
