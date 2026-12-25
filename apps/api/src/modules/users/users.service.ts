import { Injectable, NotImplementedException } from '@nestjs/common';
import type { Paginated, User } from '@room-rental/shared';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';

@Injectable()
export class UsersService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- V1 placeholder
  async findAll(_query: PaginationQueryDto): Promise<Paginated<User>> {
    throw new NotImplementedException();
  }
}
