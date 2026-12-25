import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Paginated, Room, RoomInput } from '@room-rental/shared';
import { Repository } from 'typeorm';
import { isDuplicateError, isMissingReferenceError } from '../../common/database-errors.js';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { RoomEntity } from './room.entity.js';

@Injectable()
export class RoomsService {
  constructor(@InjectRepository(RoomEntity) private readonly rooms: Repository<RoomEntity>) {}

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
    if (!(await this.rooms.existsBy({ id }))) throw new NotFoundException('Room not found');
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
