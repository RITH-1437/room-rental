import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeasesController } from './leases.controller.js';
import { LeasesService } from './leases.service.js';
import { LeaseEntity } from './lease.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([LeaseEntity])],
  controllers: [LeasesController],
  providers: [LeasesService],
  exports: [LeasesService],
})
export class LeasesModule {}
