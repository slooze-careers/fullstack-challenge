import { SetMetadata, UseGuards, applyDecorators } from '@nestjs/common';
import { Role } from '@prisma/client';
import { RoleGuard } from './role.guard';

export const ROLES_KEY = 'roles';

export function RequireRoles(...roles: Role[]) {
  return applyDecorators(
    SetMetadata(ROLES_KEY, roles),
    UseGuards(RoleGuard),
  );
}
