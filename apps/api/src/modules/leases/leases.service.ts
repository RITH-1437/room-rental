import { Injectable, NotImplementedException } from '@nestjs/common';
import type { Lease, Paginated } from '@room-rental/shared';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

@Injectable()
export class LeasesService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- V1 placeholder
  async findAll(_query: PaginationQueryDto): Promise<Paginated<Lease>> {
    throw new NotImplementedException();
  }
}
