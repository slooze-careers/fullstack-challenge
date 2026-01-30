import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class OrderItemInput {
  @Field(() => ID)
  menuItemId: string;

  @Field()
  quantity: number;
}

@InputType()
export class CreateOrderInput {
  @Field(() => ID)
  restaurantId: string;

  @Field(() => [OrderItemInput])
  items: OrderItemInput[];

  @Field(() => ID, { nullable: true })
  paymentMethodId?: string;
}
