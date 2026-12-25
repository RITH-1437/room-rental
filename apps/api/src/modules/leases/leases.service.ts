import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Lease, Paginated } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { LeaseEntity } from './lease.entity.js';

@Injectable()
export class LeasesService {
  constructor(@InjectRepository(LeaseEntity) private readonly leases: Repository<LeaseEntity>) {}

  async findAll(query: PaginationQueryDto): Promise<Paginated<Lease>> {
    const result = await paginate(this.leases, query, {
      order: { startDate: 'DESC', id: 'DESC' },
      relations: { room: true, tenant: true },
    });
    return {
      ...result,
      items: result.items.map(({ room, tenant, ...lease }) => ({
        ...lease,
        roomNumber: room.roomNumber,
        tenantName: tenant.fullName,
      })),
    };
  }
}
