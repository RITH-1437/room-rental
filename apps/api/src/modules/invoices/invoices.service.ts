import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Invoice, Paginated } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { InvoiceEntity } from './invoice.entity.js';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(InvoiceEntity) private readonly invoices: Repository<InvoiceEntity>,
  ) {}

  findAll(query: PaginationQueryDto): Promise<Paginated<Invoice>> {
    return paginate(this.invoices, query, { order: { dueDate: 'DESC', id: 'DESC' } });
  }
}
