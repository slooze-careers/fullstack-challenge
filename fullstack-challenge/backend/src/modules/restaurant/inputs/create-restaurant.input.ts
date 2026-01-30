import { InputType, Field } from '@nestjs/graphql';
import { CountryType } from '../../auth/types/country.type';

@InputType()
export class CreateRestaurantInput {
  @Field()
  name: string;

  @Field({ nullable: true })
  description: string;

  @Field({ nullable: true })
  image: string;

  @Field(() => CountryType)
  country: string;
}
