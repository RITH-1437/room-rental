import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  LeaseStatus,
  type Paginated,
  type Room,
  type RoomInput,
  RoomStatus,
} from '@room-rental/shared';
import { DataSource, Repository } from 'typeorm';
import { isDuplicateError, isMissingReferenceError } from '../../common/database-errors.js';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { LeaseEntity } from '../leases/lease.entity.js';
import { RoomEntity } from './room.entity.js';

@Injectable()
export class RoomsService {
  constructor(
    @InjectRepository(RoomEntity) private readonly rooms: Repository<RoomEntity>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(query: PaginationQueryDto): Promise<Paginated<Room>> {
    const result = await paginate(this.rooms, query, {
      order: { propertyId: 'ASC', roomNumber: 'ASC', id: 'ASC' },
      relations: { property: true },
    });
    return { ...result, items: result.items.map(toRoom) };
  }

  async create(input: RoomInput): Promise<Room> {
    const { id } = await this.save(this.rooms.create(input));
    return this.findOne(id);
  }

  async replace(id: number, input: RoomInput): Promise<Room> {
    const existing = await this.rooms.findOneBy({ id });
    if (!existing) throw new NotFoundException('Room not found');

    if (input.status !== RoomStatus.OCCUPIED || input.propertyId !== existing.propertyId) {
      const hasActiveLease = await this.dataSource
        .getRepository(LeaseEntity)
        .existsBy({ roomId: id, status: LeaseStatus.ACTIVE });
      if (hasActiveLease) {
        if (input.status !== RoomStatus.OCCUPIED) {
          throw new ConflictException(
            'Cannot change room status away from OCCUPIED while an active lease exists',
          );
        }
        throw new ConflictException(
          'Cannot move a room to another property while an active lease exists',
        );
      }
    }

    await this.save(this.rooms.create({ ...input, id }));
    return this.findOne(id);
  }

  private async findOne(id: number): Promise<Room> {
    return toRoom(await this.rooms.findOneOrFail({ where: { id }, relations: { property: true } }));
  }

  private async save(room: RoomEntity): Promise<RoomEntity> {
    try {
      return await this.rooms.save(room);
    } catch (error) {
      if (isDuplicateError(error)) {
        throw new ConflictException(`This property already has a room ${room.roomNumber}`);
      }
      if (isMissingReferenceError(error)) throw new BadRequestException('Property not found');
      throw error;
    }
  }
}

function toRoom({ property, ...room }: RoomEntity): Room {
  return { ...room, propertyName: property.name };
}
