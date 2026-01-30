import { Resolver, Query, Mutation, Args, Context, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderType } from './types/order.type';
import { CreateOrderInput } from './inputs/create-order.input';
import { GqlAuthGuard } from '@/common/guards/gql-auth.guard';

@Resolver(() => OrderType)
export class OrderResolver {
  constructor(private orderService: OrderService) {}

  @Query(() => [OrderType])
  @UseGuards(GqlAuthGuard)
  async myOrders(@Context() context: any): Promise<OrderType[]> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.orderService.getOrders(user.sub, user.role, user.country);
  }

  @Query(() => OrderType, { nullable: true })
  @UseGuards(GqlAuthGuard)
  async order(
    @Args('id', { type: () => ID }) id: string,
    @Context() context: any,
  ): Promise<OrderType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.orderService.getOrderById(id, user.sub, user.role, user.country);
  }

  @Mutation(() => OrderType)
  @UseGuards(GqlAuthGuard)
  async createOrder(
    @Args('input') input: CreateOrderInput,
    @Context() context: any,
  ): Promise<OrderType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.orderService.createOrder(user.sub, input, user.role, user.country);
  }

  @Mutation(() => OrderType)
  @UseGuards(GqlAuthGuard)
  async placeOrder(
    @Args('orderId', { type: () => ID }) orderId: string,
    @Args('paymentMethodId', { type: () => ID }) paymentMethodId: string,
    @Context() context: any,
  ): Promise<OrderType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.orderService.placeOrder(
      orderId,
      paymentMethodId,
      user.sub,
      user.role,
      user.country,
    );
  }

  @Mutation(() => OrderType)
  @UseGuards(GqlAuthGuard)
  async cancelOrder(
    @Args('orderId', { type: () => ID }) orderId: string,
    @Context() context: any,
  ): Promise<OrderType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.orderService.cancelOrder(
      orderId,
      user.sub,
      user.role,
      user.country,
    );
  }
}
