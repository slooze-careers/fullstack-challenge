import { registerEnumType } from '@nestjs/graphql';

export enum CountryType {
  INDIA = 'INDIA',
  AMERICA = 'AMERICA',
}

registerEnumType(CountryType, {
  name: 'Country',
  description: 'Countries supported in the application',
});
