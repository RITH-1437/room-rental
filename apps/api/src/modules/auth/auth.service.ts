import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { AuthTokens, JwtPayload, LoginRequest } from '@room-rental/shared';
import { compare } from 'bcryptjs';
import type { Env } from '../../config/env.validation.js';
import { UsersService } from '../users/users.service.js';

// Compared when the email is unknown, so response time doesn't reveal which emails exist.
const UNKNOWN_USER_HASH = '$2b$10$fkrVwGfh/g1uwjgGgip1jekxVOGGrvAhlwDfwBfjU7aC/Wp7c5h9e';

@Injectable()
export class AuthService {
  constructor(
    private readonly users: UsersService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  async login({ email, password }: LoginRequest): Promise<AuthTokens> {
    const user = await this.users.findForLogin(email);
    const matches = await compare(password, user?.passwordHash ?? UNKNOWN_USER_HASH);
    if (!user || !matches) throw new UnauthorizedException('Wrong email or password');

    const payload: JwtPayload = { sub: String(user.id), email: user.email, role: user.role };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwt.signAsync(payload),
      this.jwt.signAsync(payload, {
        secret: this.config.get('JWT_REFRESH_SECRET', { infer: true }),
        expiresIn: this.config.get('JWT_REFRESH_TTL_SECONDS', { infer: true }),
      }),
    ]);
    return { accessToken, refreshToken };
  }
}
