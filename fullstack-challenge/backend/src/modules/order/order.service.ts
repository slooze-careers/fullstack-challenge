import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/common/services/prisma.service';
import { CreateOrderInput } from './inputs/create-order.input';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async getOrders(userId: string, userRole: string, userCountry: string) {
    let where: any = {};

    if (userRole === 'ADMIN') {
      // Admins can see all orders
      where = {};
    } else if (userRole === Role.MANAGER) {
      // Managers can see all orders in their country
      where = {
        restaurant: {
          country: userCountry,
        },
      };
    } else {
      // Members can only see their own orders in their country
      where = {
        AND: [
          { userId },
          {
            restaurant: {
              country: userCountry,
            },
          },
        ],
      };
    }

    return this.prisma.order.findMany({
      where,
      include: {
        restaurant: {
          include: {
            menuItems: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  }

  async getOrderById(
    id: string,
    userId?: string,
    userRole?: Role,
    userCountry?: string,
  ) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: {
        restaurant: {
          include: {
            menuItems: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Check if user has access to this order
    if (userRole === 'ADMIN') {
      return order;
    }

    if (userRole === Role.MANAGER) {
      if (!userCountry || order.restaurant.country !== userCountry) {
        throw new ForbiddenException(
          'You can only view orders from your country',
        );
      }
      return order;
    }

    if (order.userId !== userId) {
      throw new ForbiddenException('You can only view your own orders');
    }

    return order;
  }

  async createOrder(
    userId: string,
    input: CreateOrderInput,
    userRole: string,
    userCountry: string,
  ) {
    // Get restaurant
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: input.restaurantId },
    });

    if (!restaurant) {
      throw new Error('Restaurant not found');
    }

    // Check country access for non-admin users
    if (userRole !== 'ADMIN' && restaurant.country !== userCountry) {
      throw new ForbiddenException(
        `You can only order from restaurants in your country (${userCountry})`,
      );
    }

    // Calculate total amount
    let totalAmount = 0;
    const orderItems = [];

    for (const item of input.items) {
      const menuItem = await this.prisma.menuItem.findUnique({
        where: { id: item.menuItemId },
      });

      if (!menuItem) {
        throw new Error(`Menu item ${item.menuItemId} not found`);
      }

      const itemTotal = menuItem.price * item.quantity;
      totalAmount += itemTotal;

      orderItems.push({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        price: menuItem.price,
      });
    }

    // Create order with order items
    return this.prisma.order.create({
      data: {
        userId,
        restaurantId: input.restaurantId,
        paymentMethodId: input.paymentMethodId || null,
        totalAmount,
        status: 'PENDING',
        orderItems: {
          createMany: {
            data: orderItems,
          },
        },
      },
      include: {
        restaurant: {
          include: {
            menuItems: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  }

  async updateOrderStatus(
    orderId: string,
    status: string,
    userId: string,
    userRole: string,
  ) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    if (
      userRole !== 'ADMIN' &&
      userRole !== 'MANAGER' &&
      order.userId !== userId
    ) {
      throw new ForbiddenException('You cannot update this order');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: { status },
      include: {
        restaurant: {
          include: {
            menuItems: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  }

  async cancelOrder(
    orderId: string,
    userId: string,
    userRole: string,
    userCountry: string,
  ) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { restaurant: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Check permissions: only Admin and Manager can cancel orders
    if (userRole !== 'ADMIN' && userRole !== 'MANAGER') {
      throw new ForbiddenException('Only admins and managers can cancel orders');
    }

    // Check country access for non-admin users
    if (
      userRole !== 'ADMIN' &&
      order.restaurant.country !== userCountry
    ) {
      throw new ForbiddenException(
        'You can only cancel orders from your country',
      );
    }

    // Only cancel if order is still pending
    if (order.status !== 'PENDING') {
      throw new Error('Can only cancel pending orders');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: { status: 'CANCELLED' },
      include: {
        restaurant: {
          include: {
            menuItems: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  }

  async placeOrder(
    orderId: string,
    paymentMethodId: string,
    userId: string,
    userRole: string,
    userCountry: string,
  ) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { restaurant: true },
    });

    if (!order) {
      throw new Error('Order not found');
    }

    // Check permissions: only Admin and Manager can place orders
    if (userRole !== 'ADMIN' && userRole !== 'MANAGER') {
      throw new ForbiddenException(
        'Only admins and managers can place orders',
      );
    }

    // Check country access for non-admin users
    if (
      userRole !== 'ADMIN' &&
      order.restaurant.country !== userCountry
    ) {
      throw new ForbiddenException(
        'You can only place orders from your country',
      );
    }

    if (order.status !== 'PENDING') {
      throw new Error('Only pending orders can be placed');
    }

    // Verify payment method exists and belongs to the user
    const paymentMethod = await this.prisma.paymentMethod.findUnique({
      where: { id: paymentMethodId },
    });

    if (!paymentMethod || paymentMethod.userId !== order.userId) {
      throw new Error('Invalid payment method');
    }

    return this.prisma.order.update({
      where: { id: orderId },
      data: {
        status: 'CONFIRMED',
        paymentMethodId,
      },
      include: {
        restaurant: {
          include: {
            menuItems: true,
          },
        },
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  }
}
