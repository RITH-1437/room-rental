import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Paginated, Property, PropertyInput } from '@room-rental/shared';
import { Repository } from 'typeorm';
import { isMissingReferenceError } from '../../common/database-errors.js';
import type { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { paginate } from '../../common/pagination.js';
import { PropertyEntity } from './property.entity.js';

@Injectable()
export class PropertiesService {
  constructor(
    @InjectRepository(PropertyEntity) private readonly properties: Repository<PropertyEntity>,
  ) {}

  findAll(query: PaginationQueryDto): Promise<Paginated<Property>> {
    return paginate(this.properties, query, { order: { name: 'ASC', id: 'ASC' } });
  }

  async create(ownerId: number, input: PropertyInput): Promise<Property> {
    try {
      return await this.properties.save(this.properties.create({ ...input, ownerId }));
    } catch (error) {
      if (isMissingReferenceError(error)) {
        throw new BadRequestException('Owner does not exist');
      }
      throw error;
    }
  }

  async replace(id: number, input: PropertyInput, ownerId: number): Promise<Property> {
    const property = await this.properties.findOneBy({ id });
    if (!property) throw new NotFoundException('Property not found');
    if (property.ownerId !== ownerId) {
      throw new ForbiddenException('You do not own this property');
    }
    return this.properties.save(this.properties.merge(property, input));
  }
}
