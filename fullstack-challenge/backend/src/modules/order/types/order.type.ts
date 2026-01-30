import { ObjectType, Field, ID, Float, registerEnumType } from '@nestjs/graphql';
import { RestaurantType } from '../../restaurant/types/restaurant.type';
import { MenuItemType } from '../../menu/types/menu-item.type';

export enum OrderStatusType {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

registerEnumType(OrderStatusType, {
  name: 'OrderStatus',
  description: 'Order status values',
});

@ObjectType()
export class OrderItemType {
  @Field(() => ID)
  id: string;

  @Field(() => ID)
  menuItemId: string;

  @Field(() => MenuItemType)
  menuItem: MenuItemType;

  @Field()
  quantity: number;

  @Field(() => Float)
  price: number;
}

@ObjectType()
export class OrderType {
  @Field(() => ID)
  id: string;

  @Field(() => RestaurantType)
  restaurant: RestaurantType;

  @Field(() => [OrderItemType])
  orderItems: OrderItemType[];

  @Field(() => Float)
  totalAmount: number;

  @Field(() => OrderStatusType)
  status: OrderStatusType;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
