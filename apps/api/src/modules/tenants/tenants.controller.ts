import { Controller, Get, Query } from '@nestjs/common';
import type { Paginated, Tenant } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { TenantsService } from './tenants.service.js';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Tenant>> {
    return this.tenantsService.findAll(query);
  }
}
