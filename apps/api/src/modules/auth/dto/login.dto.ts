import type { LoginRequest } from '@room-rental/shared';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { Trim } from '../../../common/decorators/trim.decorator.js';

export class LoginDto implements LoginRequest {
  @Trim()
  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;
}
