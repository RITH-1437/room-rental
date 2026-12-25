import type { MigrationInterface, QueryRunner } from 'typeorm';
import { readSqlFile } from '../sql-file.js';

export class InitialSchema1766620800000 implements MigrationInterface {
  async up(queryRunner: QueryRunner): Promise<void> {
    // schema.sql creates expenses last, so if it exists the schema was already loaded by hand.
    if (await queryRunner.hasTable('expenses')) return;
    await queryRunner.query(await readSqlFile('schema.sql'));
  }

  async down(): Promise<void> {
    throw new Error(
      'Reverting the initial schema would delete all data. Drop the database by hand.',
    );
  }
}
