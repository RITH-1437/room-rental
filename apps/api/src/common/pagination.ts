import type { Paginated } from '@room-rental/shared';
import type { FindManyOptions, ObjectLiteral, Repository } from 'typeorm';
import type { PaginationQueryDto } from './dto/pagination-query.dto.js';

/** Loads one page of rows. Give `order` a unique last key so rows never repeat across pages. */
export async function paginate<Entity extends ObjectLiteral>(
  repository: Repository<Entity>,
  { page, pageSize }: PaginationQueryDto,
  options: Pick<FindManyOptions<Entity>, 'order' | 'relations'>,
): Promise<Paginated<Entity>> {
  const [items, total] = await repository.findAndCount({
    ...options,
    skip: (page - 1) * pageSize,
    take: pageSize,
  });
  return { items, total, page, pageSize };
}
