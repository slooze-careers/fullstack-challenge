import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/common/services/prisma.service';

import { CreateRestaurantInput } from './inputs/create-restaurant.input';

@Injectable()
export class RestaurantService {
  constructor(private prisma: PrismaService) {}

  async getRestaurants(
    country?: string,
    userId?: string,
    userRole?: string,
    userCountry?: string,
  ) {
    const where: any = {};

    // If user is not admin, restrict to their country
    if (userRole && userRole !== 'ADMIN' && country) {
      if (!userCountry || country !== userCountry) {
        throw new ForbiddenException(
          `You can only access restaurants from ${userCountry}`,
        );
      }
      where.country = country;
    } else if (userRole && userRole !== 'ADMIN') {
      if (!userCountry) {
        throw new ForbiddenException('User country is required');
      }
      where.country = userCountry;
    } else if (country) {
      where.country = country;
    }

    return this.prisma.restaurant.findMany({
      where,
      include: {
        menuItems: true,
        createdBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async getRestaurantById(id: string) {
    return this.prisma.restaurant.findUnique({
      where: { id },
      include: {
        menuItems: true,
        createdBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async createRestaurant(
    input: CreateRestaurantInput,
    userId: string,
    userRole: string,
  ) {
    if (userRole !== 'ADMIN') {
      throw new ForbiddenException(
        'Only admins can create restaurants',
      );
    }

    return this.prisma.restaurant.create({
      data: {
        ...input,
        createdById: userId,
      },
      include: {
        menuItems: true,
      },
    });
  }

  async updateRestaurant(id: string, data: any, userId: string, userRole: string) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new Error('Restaurant not found');
    }

    if (userRole !== 'ADMIN' && restaurant.createdById !== userId) {
      throw new ForbiddenException(
        'You can only update your own restaurants',
      );
    }

    return this.prisma.restaurant.update({
      where: { id },
      data,
      include: {
        menuItems: true,
      },
    });
  }

  async deleteRestaurant(id: string, userId: string, userRole: string) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      throw new Error('Restaurant not found');
    }

    if (userRole !== 'ADMIN' && restaurant.createdById !== userId) {
      throw new ForbiddenException(
        'You can only delete your own restaurants',
      );
    }

    return this.prisma.restaurant.delete({
      where: { id },
    });
  }
}
