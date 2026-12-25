import { Controller, Get, Query } from '@nestjs/common';
import type { Lease, Paginated } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { LeasesService } from './leases.service.js';

@Controller('leases')
export class LeasesController {
  constructor(private readonly leasesService: LeasesService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Lease>> {
    return this.leasesService.findAll(query);
  }
}
