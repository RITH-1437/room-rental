import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { type Paginated, Role, type Tenant } from '@room-rental/shared';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { TenantInputDto } from './dto/tenant-input.dto.js';
import { TenantsService } from './tenants.service.js';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Tenant>> {
    return this.tenantsService.findAll(query);
  }

  @Roles(Role.OWNER, Role.MANAGER)
  @Post()
  create(@Body() input: TenantInputDto): Promise<Tenant> {
    return this.tenantsService.create(input);
  }

  @Roles(Role.OWNER, Role.MANAGER)
  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body() input: TenantInputDto): Promise<Tenant> {
    return this.tenantsService.replace(id, input);
  }
}
