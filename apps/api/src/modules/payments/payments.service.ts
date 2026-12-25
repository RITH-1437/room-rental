import { Injectable, NotImplementedException } from '@nestjs/common';
import type { Paginated, Payment } from '@room-rental/shared';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

@Injectable()
export class PaymentsService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- V1 placeholder
  async findAll(_query: PaginationQueryDto): Promise<Paginated<Payment>> {
    throw new NotImplementedException();
  }
}
