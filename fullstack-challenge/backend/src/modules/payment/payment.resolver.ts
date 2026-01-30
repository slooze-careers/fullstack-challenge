import { Resolver, Query, Mutation, Args, Context, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentMethodType } from './types/payment-method.type';
import { CreatePaymentMethodInput } from './inputs/create-payment-method.input';
import { GqlAuthGuard } from '@/common/guards/gql-auth.guard';

@Resolver(() => PaymentMethodType)
export class PaymentResolver {
  constructor(private paymentService: PaymentService) {}

  @Query(() => [PaymentMethodType])
  @UseGuards(GqlAuthGuard)
  async myPaymentMethods(
    @Context() context: any,
  ): Promise<PaymentMethodType[]> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.paymentService.getPaymentMethods(user.sub);
  }

  @Mutation(() => PaymentMethodType)
  @UseGuards(GqlAuthGuard)
  async createPaymentMethod(
    @Args('input') input: CreatePaymentMethodInput,
    @Args('userId', { type: () => ID, nullable: true }) userId?: string,
    @Context() context?: any,
  ): Promise<PaymentMethodType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }

    const targetUserId = userId || user.sub;

    // Non-admin users can only create payment methods for themselves
    if (user.role !== 'ADMIN' && targetUserId !== user.sub) {
      throw new Error(
        'You can only create payment methods for yourself',
      );
    }

    return this.paymentService.createPaymentMethod(
      targetUserId,
      input,
      user.role,
    );
  }

  @Mutation(() => PaymentMethodType)
  @UseGuards(GqlAuthGuard)
  async updatePaymentMethod(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: CreatePaymentMethodInput,
    @Context() context: any,
  ): Promise<PaymentMethodType> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    return this.paymentService.updatePaymentMethod(
      id,
      user.sub,
      input,
      user.role,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(GqlAuthGuard)
  async deletePaymentMethod(
    @Args('id', { type: () => ID }) id: string,
    @Context() context: any,
  ): Promise<boolean> {
    const user = context.req.user;
    if (!user) {
      throw new Error('Not authenticated');
    }
    await this.paymentService.deletePaymentMethod(id, user.sub, user.role);
    return true;
  }
}
