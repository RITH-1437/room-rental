import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Expense, Paginated } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { ExpenseEntity } from './expense.entity.js';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(ExpenseEntity) private readonly expenses: Repository<ExpenseEntity>,
  ) {}

  findAll(query: PaginationQueryDto): Promise<Paginated<Expense>> {
    return paginate(this.expenses, query, { order: { expenseDate: 'DESC', id: 'DESC' } });
  }
}
