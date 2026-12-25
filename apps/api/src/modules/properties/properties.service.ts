import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Paginated, Property, PropertyInput } from '@room-rental/shared';
import { Repository } from 'typeorm';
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

  create(ownerId: number, input: PropertyInput): Promise<Property> {
    return this.properties.save(this.properties.create({ ...input, ownerId }));
  }

  async replace(id: number, input: PropertyInput): Promise<Property> {
    const property = await this.properties.findOneBy({ id });
    if (!property) throw new NotFoundException('Property not found');
    return this.properties.save(this.properties.merge(property, input));
  }
}
