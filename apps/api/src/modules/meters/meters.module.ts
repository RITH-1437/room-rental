import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetersController } from './meters.controller.js';
import { MetersService } from './meters.service.js';
import { MeterEntity } from './meter.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([MeterEntity])],
  controllers: [MetersController],
  providers: [MetersService],
  exports: [MetersService],
})
export class MetersModule {}
