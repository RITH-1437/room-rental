import { Controller, Get, Query } from '@nestjs/common';
import type { Paginated, Payment } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { PaymentsService } from './payments.service.js';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Payment>> {
    return this.paymentsService.findAll(query);
  }
}
