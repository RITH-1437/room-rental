import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Paginated, Payment } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { PaymentEntity } from './payment.entity.js';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(PaymentEntity) private readonly payments: Repository<PaymentEntity>,
  ) {}

  async findAll(query: PaginationQueryDto): Promise<Paginated<Payment>> {
    const result = await paginate(this.payments, query, {
      order: { paidAt: 'DESC', id: 'DESC' },
      relations: { invoice: true },
    });
    return {
      ...result,
      items: result.items.map(({ invoice, ...payment }) => ({
        ...payment,
        invoiceNumber: invoice.invoiceNumber,
        paidAt: payment.paidAt.toISOString(),
      })),
    };
  }
}
