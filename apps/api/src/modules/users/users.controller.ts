import { Controller, Get, Query } from '@nestjs/common';
import { type Paginated, Role, type User } from '@room-rental/shared';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { UsersService } from './users.service.js';

@Roles(Role.OWNER)
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<User>> {
    return this.usersService.findAll(query);
  }
}
