import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Role, Country } from '@prisma/client';

@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private requiredRoles: Role[]) {}

  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    if (!this.requiredRoles.includes(user.role)) {
      throw new ForbiddenException(
        `This action requires one of these roles: ${this.requiredRoles.join(', ')}`,
      );
    }

    return true;
  }
}

@Injectable()
export class CountryGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const ctx = GqlExecutionContext.create(context);
    const request = ctx.getContext().req;
    const user = request.user;
    const args = ctx.getArgs();

    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    // If user is admin, allow access to all countries
    if (user.role === Role.ADMIN) {
      return true;
    }

    // For manager and member, restrict to their country
    if (args.country && args.country !== user.country) {
      throw new ForbiddenException(
        `You can only access data from ${user.country}`,
      );
    }

    return true;
  }
}
