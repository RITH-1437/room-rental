import { SetMetadata } from '@nestjs/common';
import type { Role } from '@room-rental/shared';

export const ROLES_KEY = 'roles';

/** Limits a route to the given roles. Without it, any signed-in user is allowed. */
export const Roles = (...roles: Role[]) => SetMetadata(ROLES_KEY, roles);
