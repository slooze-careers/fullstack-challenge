import { Resolver, Query, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserType } from './types/user.type';
import { LoginInput } from './inputs/login.input';
import { RegisterInput } from './inputs/register.input';
import { AuthPayloadType } from './types/auth-payload.type';
import { GqlAuthGuard } from '@/common/guards/gql-auth.guard';

@Resolver()
export class AuthResolver {
  constructor(private authService: AuthService) {}

  @Mutation(() => AuthPayloadType)
  async login(
    @Args('input') input: LoginInput,
  ): Promise<AuthPayloadType> {
    const user = await this.authService.validateUser(
      input.email,
      input.password,
    );

    if (!user) {
      throw new Error('Invalid email or password');
    }

    return this.authService.login(user);
  }

  @Mutation(() => AuthPayloadType)
  async register(
    @Args('input') input: RegisterInput,
  ): Promise<AuthPayloadType> {
    return this.authService.register(
      input.email,
      input.password,
      input.firstName,
      input.lastName,
      input.country,
    );
  }

  @Query(() => UserType)
  @UseGuards(GqlAuthGuard)
  async me(@Context() context: any): Promise<UserType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.authService.getUserById(user.sub);
  }
}
