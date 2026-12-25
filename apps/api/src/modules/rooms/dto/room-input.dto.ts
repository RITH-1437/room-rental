import { type RoomInput, RoomStatus } from '@room-rental/shared';
import { IsEnum, IsInt, IsNotEmpty, IsString, Matches, MaxLength, Min } from 'class-validator';
import { Trim } from '../../../common/decorators/trim.decorator.js';

export class RoomInputDto implements RoomInput {
  @IsInt({ message: 'Choose a property' })
  @Min(1, { message: 'Choose a property' })
  propertyId!: number;

  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'Room number is required' })
  @MaxLength(30)
  roomNumber!: string;

  // Fits DECIMAL(12, 2).
  @Matches(/^\d{1,10}(\.\d{1,2})?$/, {
    message: 'Monthly rent must be an amount such as 250 or 250.50',
  })
  monthlyRent!: string;

  @IsEnum(RoomStatus)
  status!: RoomStatus;
}
