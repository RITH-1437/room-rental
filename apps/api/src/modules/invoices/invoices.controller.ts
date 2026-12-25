import { Controller, Get, Query } from '@nestjs/common';
import type { Invoice, Paginated } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { InvoicesService } from './invoices.service.js';

@Controller('invoices')
export class InvoicesController {
  constructor(private readonly invoicesService: InvoicesService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Invoice>> {
    return this.invoicesService.findAll(query);
  }
}
