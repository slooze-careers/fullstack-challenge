import { ObjectType, Field, ID, Float } from '@nestjs/graphql';

@ObjectType()
export class MenuItemType {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description: string;

  @Field(() => Float)
  price: number;

  @Field({ nullable: true })
  image: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
