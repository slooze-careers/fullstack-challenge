import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class PaymentMethodType {
  @Field(() => ID)
  id: string;

  @Field()
  cardNumber: string;

  @Field()
  cardHolder: string;

  @Field()
  expiryDate: string;

  @Field()
  isDefault: boolean;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
