import { registerEnumType } from '@nestjs/graphql';

export enum RoleType {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  MEMBER = 'MEMBER',
}

registerEnumType(RoleType, {
  name: 'Role',
  description: 'User roles in the application',
});
