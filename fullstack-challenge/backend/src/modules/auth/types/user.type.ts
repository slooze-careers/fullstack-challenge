import { ObjectType, Field, ID } from '@nestjs/graphql';
import { RoleType } from './role.type';
import { CountryType } from './country.type';
import { PaymentMethodType } from '../../payment/types/payment-method.type';

@ObjectType()
export class UserType {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;

  @Field(() => RoleType)
  role: string;

  @Field(() => CountryType)
  country: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => [PaymentMethodType], { nullable: true })
  paymentMethods?: any[];
}
