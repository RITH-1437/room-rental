import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { type JwtPayload, type Paginated, type Property, Role } from '@room-rental/shared';
import { CurrentUser } from '../../common/decorators/current-user.decorator.js';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { PropertyInputDto } from './dto/property-input.dto.js';
import { PropertiesService } from './properties.service.js';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Property>> {
    return this.propertiesService.findAll(query);
  }

  @Roles(Role.OWNER)
  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() input: PropertyInputDto): Promise<Property> {
    return this.propertiesService.create(Number(user.sub), input);
  }

  @Roles(Role.OWNER)
  @Put(':id')
  replace(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseIntPipe) id: number,
    @Body() input: PropertyInputDto,
  ): Promise<Property> {
    return this.propertiesService.replace(id, input, Number(user.sub));
  }
}
