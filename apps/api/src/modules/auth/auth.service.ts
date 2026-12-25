import { Injectable, NotImplementedException } from '@nestjs/common';
import type { AuthTokens, LoginRequest } from '@room-rental/shared';

@Injectable()
export class AuthService {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- V1 placeholder
  async login(_credentials: LoginRequest): Promise<AuthTokens> {
    throw new NotImplementedException();
  }
}
