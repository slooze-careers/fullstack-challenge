import { InputType, Field } from '@nestjs/graphql';
import { CountryType } from '../types/country.type';

@InputType()
export class RegisterInput {
  @Field()
  email: string;

  @Field()
  password: string;

  @Field()
  firstName: string;

  @Field()
  lastName: string;

  @Field(() => CountryType, { defaultValue: 'INDIA' })
  country: string;
}
