import { ObjectType, Field, ID } from '@nestjs/graphql';
import { CountryType } from '../../auth/types/country.type';
import { MenuItemType } from '../../menu/types/menu-item.type';

@ObjectType()
export class RestaurantType {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description: string;

  @Field({ nullable: true })
  image: string;

  @Field(() => CountryType)
  country: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => [MenuItemType], { nullable: true })
  menuItems?: MenuItemType[];
}
