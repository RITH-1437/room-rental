import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Paginated, Tenant, TenantInput } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { TenantEntity } from './tenant.entity.js';

@Injectable()
export class TenantsService {
  constructor(@InjectRepository(TenantEntity) private readonly tenants: Repository<TenantEntity>) {}

  findAll(query: PaginationQueryDto): Promise<Paginated<Tenant>> {
    return paginate(this.tenants, query, { order: { fullName: 'ASC', id: 'ASC' } });
  }

  create(input: TenantInput): Promise<Tenant> {
    return this.tenants.save(this.tenants.create(input));
  }

  async replace(id: number, input: TenantInput): Promise<Tenant> {
    if (!(await this.tenants.existsBy({ id }))) throw new NotFoundException('Tenant not found');
    return this.tenants.save(this.tenants.create({ ...input, id }));
  }
}
