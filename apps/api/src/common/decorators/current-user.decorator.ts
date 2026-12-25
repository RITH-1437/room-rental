import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { JwtPayload } from '@room-rental/shared';
import type { AuthenticatedRequest } from '../guards/jwt-auth.guard.js';

export const CurrentUser = createParamDecorator(
  (_data: unknown, context: ExecutionContext): JwtPayload | undefined =>
    context.switchToHttp().getRequest<AuthenticatedRequest>().user,
);
