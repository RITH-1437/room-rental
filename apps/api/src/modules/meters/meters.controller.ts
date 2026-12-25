import { Controller, Get, Query } from '@nestjs/common';
import type { Meter, Paginated } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { MetersService } from './meters.service.js';

@Controller('meters')
export class MetersController {
  constructor(private readonly metersService: MetersService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Meter>> {
    return this.metersService.findAll(query);
  }
}
