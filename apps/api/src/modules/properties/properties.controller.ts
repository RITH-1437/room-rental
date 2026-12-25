import { Controller, Get, Query } from '@nestjs/common';
import type { Paginated, Property } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { PropertiesService } from './properties.service.js';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Property>> {
    return this.propertiesService.findAll(query);
  }
}
