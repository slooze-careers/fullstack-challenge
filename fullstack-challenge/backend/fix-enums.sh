#!/bin/bash
# Fix all enum references to use strings

# Fix restaurant service
sed -i "s/import { Role, Country } from '@prisma\/client';//" src/modules/restaurant/restaurant.service.ts
sed -i "s/country?: Country,/country?: string,/" src/modules/restaurant/restaurant.service.ts  
sed -i "s/userRole?: Role,/userRole?: string,/" src/modules/restaurant/restaurant.service.ts
sed -i "s/userCountry?: Country,/userCountry?: string,/" src/modules/restaurant/restaurant.service.ts
sed -i "s/userRole !== Role\.ADMIN/userRole !== 'ADMIN'/g" src/modules/restaurant/restaurant.service.ts
sed -i "s/userRole: Role,/userRole: string,/g" src/modules/restaurant/restaurant.service.ts
sed -i "s/userRole !== Role\.ADMIN/userRole !== 'ADMIN'/g" src/modules/restaurant/restaurant.service.ts

# Fix payment service  
sed -i "s/import { Role } from '@prisma\/client';//" src/modules/payment/payment.service.ts
sed -i "s/userRole: Role,/userRole: string,/g" src/modules/payment/payment.service.ts
sed -i "s/userRole !== Role\.ADMIN/userRole !== 'ADMIN'/g" src/modules/payment/payment.service.ts

