import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { type Paginated, Role, type Room } from '@room-rental/shared';
import { Roles } from '../../common/decorators/roles.decorator.js';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { RoomInputDto } from './dto/room-input.dto.js';
import { RoomsService } from './rooms.service.js';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Get()
  findAll(@Query() query: PaginationQueryDto): Promise<Paginated<Room>> {
    return this.roomsService.findAll(query);
  }

  @Roles(Role.OWNER, Role.MANAGER)
  @Post()
  create(@Body() input: RoomInputDto): Promise<Room> {
    return this.roomsService.create(input);
  }

  @Roles(Role.OWNER, Role.MANAGER)
  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body() input: RoomInputDto): Promise<Room> {
    return this.roomsService.replace(id, input);
  }
}
