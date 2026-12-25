import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Meter, Paginated } from '@room-rental/shared';
import { Repository } from 'typeorm';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { MeterEntity } from './meter.entity.js';

@Injectable()
export class MetersService {
  constructor(@InjectRepository(MeterEntity) private readonly meters: Repository<MeterEntity>) {}

  async findAll(query: PaginationQueryDto): Promise<Paginated<Meter>> {
    const result = await paginate(this.meters, query, {
      order: { roomId: 'ASC', id: 'ASC' },
      relations: { room: true },
    });
    return {
      ...result,
      items: result.items.map(({ room, ...meter }) => ({
        ...meter,
        roomNumber: room.roomNumber,
      })),
    };
  }
}
