import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseConfig } from '../config/database.config.js';

@Module({
  imports: [TypeOrmModule.forRootAsync({ inject: [ConfigService], useFactory: databaseConfig })],
})
export class DatabaseModule {}
