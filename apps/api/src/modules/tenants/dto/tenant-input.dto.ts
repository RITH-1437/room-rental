import type { TenantInput } from '@room-rental/shared';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { Trim, TrimToNull } from '../../../common/decorators/trim.decorator.js';

export class TenantInputDto implements TenantInput {
  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  @MaxLength(150)
  fullName!: string;

  @Trim()
  @IsString()
  @IsNotEmpty({ message: 'Phone is required' })
  @MaxLength(30)
  phone!: string;

  @TrimToNull()
  @IsOptional()
  @IsEmail({}, { message: 'Email must be a valid address' })
  @MaxLength(255)
  email: string | null = null;

  @TrimToNull()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  idNumber: string | null = null;
}
