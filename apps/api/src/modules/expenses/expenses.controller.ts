import { Controller, Get, Query } from '@nestjs/common';
import type { Expense, Paginated } from '@room-rental/shared';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { ExpensesService } from './expenses.service.js';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Expense>> {
    return this.expensesService.findAll(query);
  }
}
