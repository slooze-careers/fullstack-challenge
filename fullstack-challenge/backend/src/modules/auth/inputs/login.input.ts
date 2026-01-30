import { InputType, Field } from '@nestjs/graphql';
import { CountryType } from '../types/country.type';

@InputType()
export class LoginInput {
  @Field()
  email: string;

  @Field()
  password: string;
}
