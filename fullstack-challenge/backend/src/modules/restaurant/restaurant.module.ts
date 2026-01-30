import { Module } from '@nestjs/common';
import { RestaurantResolver } from './restaurant.resolver';
import { RestaurantService } from './restaurant.service';
import { PrismaService } from '@/common/services/prisma.service';

@Module({
  providers: [RestaurantResolver, RestaurantService, PrismaService],
  exports: [RestaurantService],
})
export class RestaurantModule {}
