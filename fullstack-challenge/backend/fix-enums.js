const fs = require('fs');
const path = require('path');

function fixFile(filePath, replacements) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  replacements.forEach(([from, to]) => {
    content = content.replace(new RegExp(from, 'g'), to);
  });
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Fixed: ${filePath}`);
}

// Fix restaurant service
fixFile('src/modules/restaurant/restaurant.service.ts', [
  ["import { Role, Country } from '@prisma/client';", ""],
  ["country\\?: Country", "country?: string"],
  ["userRole\\?: Role", "userRole?: string"],
  ["userCountry\\?: Country", "userCountry?: string"],
  ["userRole !== Role\\.ADMIN", "userRole !== 'ADMIN'"],
  ["userRole: Role", "userRole: string"],
]);

// Fix payment service
fixFile('src/modules/payment/payment.service.ts', [
  ["import { Role } from '@prisma/client';", ""],
  ["userRole: Role", "userRole: string"],
  ["userRole !== Role\\.ADMIN", "userRole !== 'ADMIN'"],
]);

// Fix order service
fixFile('src/modules/order/order.service.ts', [
  ["import { Role, OrderStatus } from '@prisma/client';", ""],
  ["userRole: Role", "userRole: string"],
  ["status: OrderStatus", "status: string"],
  ["userRole === Role\\.ADMIN", "userRole === 'ADMIN'"],
  ["userRole !== Role\\.ADMIN", "userRole !== 'ADMIN'"],
  ["userRole !== Role\\.MANAGER", "userRole !== 'MANAGER'"],
  ["status: OrderStatus\\.PENDING", "status: 'PENDING'"],
  ["status: OrderStatus\\.CONFIRMED", "status: 'CONFIRMED'"],
  ["status: OrderStatus\\.CANCELLED", "status: 'CANCELLED'"],
  ["status !== OrderStatus\\.PENDING", "status !== 'PENDING'"],
]);

console.log('All files fixed!');
