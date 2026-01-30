import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreatePaymentMethodInput {
  @Field()
  cardNumber: string;

  @Field()
  cardHolder: string;

  @Field()
  expiryDate: string;

  @Field()
  cvv: string;

  @Field({ defaultValue: false })
  isDefault: boolean;
}
