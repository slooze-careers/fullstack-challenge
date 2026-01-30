import { Resolver, Query, Mutation, Args, Context, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantService } from './restaurant.service';
import { RestaurantType } from './types/restaurant.type';
import { CreateRestaurantInput } from './inputs/create-restaurant.input';
import { CountryType } from '../auth/types/country.type';
import { GqlAuthGuard } from '@/common/guards/gql-auth.guard';

@Resolver(() => RestaurantType)
export class RestaurantResolver {
  constructor(private restaurantService: RestaurantService) {}

  @Query(() => [RestaurantType])
  @UseGuards(GqlAuthGuard)
  async restaurants(
    @Args('country', { type: () => CountryType, nullable: true })
    country?: string,
    @Context() context: any,
  ): Promise<RestaurantType[]> {
    const user = context.req.user;
    return this.restaurantService.getRestaurants(
      country as any,
      user?.sub,
      user?.role,
      user?.country,
    );
  }

  @Query(() => RestaurantType, { nullable: true })
  @UseGuards(GqlAuthGuard)
  async restaurant(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<RestaurantType> {
    return this.restaurantService.getRestaurantById(id);
  }

  @Mutation(() => RestaurantType)
  @UseGuards(GqlAuthGuard)
  async createRestaurant(
    @Args('input') input: CreateRestaurantInput,
    @Context() context: any,
  ): Promise<RestaurantType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.restaurantService.createRestaurant(
      input,
      user.sub,
      user.role,
    );
  }

  @Mutation(() => RestaurantType)
  @UseGuards(GqlAuthGuard)
  async updateRestaurant(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: CreateRestaurantInput,
    @Context() context: any,
  ): Promise<RestaurantType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.restaurantService.updateRestaurant(
      id,
      input,
      user.sub,
      user.role,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deleteRestaurant(
    @Args('id', { type: () => ID }) id: string,
    @Context() context: any,
  ): Promise<boolean> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    await this.restaurantService.deleteRestaurant(id, user.sub, user.role);
    return true;
  }
}
