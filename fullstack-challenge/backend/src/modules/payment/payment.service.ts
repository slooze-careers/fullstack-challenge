import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/common/services/prisma.service';

import { CreatePaymentMethodInput } from './inputs/create-payment-method.input';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  async getPaymentMethods(userId: string) {
    return this.prisma.paymentMethod.findMany({
      where: { userId },
    });
  }

  async createPaymentMethod(
    userId: string,
    input: CreatePaymentMethodInput,
    userRole: string,
  ) {
    // Check if card already exists
    const existing = await this.prisma.paymentMethod.findUnique({
      where: {
        userId_cardNumber: {
          userId,
          cardNumber: input.cardNumber,
        },
      },
    });

    if (existing) {
      throw new Error('Payment method already exists');
    }

    // If this is the default, remove default from others
    if (input.isDefault) {
      await this.prisma.paymentMethod.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.paymentMethod.create({
      data: {
        userId,
        ...input,
      },
    });
  }

  async updatePaymentMethod(
    id: string,
    userId: string,
    input: any,
    userRole: string,
  ) {
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException('Only admins can update payment methods');
    }

    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!paymentMethod) {
      throw new Error('Payment method not found');
    }

    // If setting as default, remove default from others
    if (input.isDefault) {
      await this.prisma.paymentMethod.updateMany({
        where: { userId: paymentMethod.userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    return this.prisma.paymentMethod.update({
      where: { id },
      data: input,
    });
  }

  async deletePaymentMethod(
    id: string,
    userId: string,
    userRole: string,
  ) {
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException('Only admins can delete payment methods');
    }

    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id },
    });

    if (!paymentMethod) {
      throw new Error('Payment method not found');
    }

    return this.prisma.paymentMethod.delete({
      where: { id },
    });
  }
}
