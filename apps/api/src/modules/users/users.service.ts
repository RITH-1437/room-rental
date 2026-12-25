import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Paginated, User } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { UserEntity } from './user.entity.js';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(UserEntity) private readonly users: Repository<UserEntity>) {}

  findAll(query: PaginationQueryDto): Promise<Paginated<User>> {
    return paginate(this.users, query, { order: { id: 'ASC' } });
  }

  findActiveById(id: number): Promise<User | null> {
    return this.users.findOneBy({ id, isActive: true });
  }

  /** Includes the password hash, for checking a login. */
  findForLogin(email: string): Promise<UserEntity | null> {
    return this.users.findOne({
      where: { email, isActive: true },
      select: { id: true, email: true, role: true, passwordHash: true },
    });
  }
}
