import { Module } from '@nestjs/common';
import { OrderResolver } from './order.resolver';
import { OrderService } from './order.service';
import { PrismaService } from '@/common/services/prisma.service';

@Module({
  providers: [OrderResolver, OrderService, PrismaService],
  exports: [OrderService],
})
export class OrderModule {}
