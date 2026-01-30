"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RestaurantService", {
    enumerable: true,
    get: function() {
        return RestaurantService;
    }
});
const _common = require("@nestjs/common");
const _prismaservice = require("../../common/services/prisma.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let RestaurantService = class RestaurantService {
    async getRestaurants(country, userId, userRole, userCountry) {
        const where = {};
        // If user is not admin, restrict to their country
        if (userRole && userRole !== 'ADMIN' && country) {
            if (!userCountry || country !== userCountry) {
                throw new _common.ForbiddenException(`You can only access restaurants from ${userCountry}`);
            }
            where.country = country;
        } else if (userRole && userRole !== 'ADMIN') {
            if (!userCountry) {
                throw new _common.ForbiddenException('User country is required');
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
                        lastName: true
                    }
                }
            }
        });
    }
    async getRestaurantById(id) {
        return this.prisma.restaurant.findUnique({
            where: {
                id
            },
            include: {
                menuItems: true,
                createdBy: {
                    select: {
                        id: true,
                        email: true,
                        firstName: true,
                        lastName: true
                    }
                }
            }
        });
    }
    async createRestaurant(input, userId, userRole) {
        if (userRole !== 'ADMIN') {
            throw new _common.ForbiddenException('Only admins can create restaurants');
        }
        return this.prisma.restaurant.create({
            data: {
                ...input,
                createdById: userId
            },
            include: {
                menuItems: true
            }
        });
    }
    async updateRestaurant(id, data, userId, userRole) {
        const restaurant = await this.prisma.restaurant.findUnique({
            where: {
                id
            }
        });
        if (!restaurant) {
            throw new Error('Restaurant not found');
        }
        if (userRole !== 'ADMIN' && restaurant.createdById !== userId) {
            throw new _common.ForbiddenException('You can only update your own restaurants');
        }
        return this.prisma.restaurant.update({
            where: {
                id
            },
            data,
            include: {
                menuItems: true
            }
        });
    }
    async deleteRestaurant(id, userId, userRole) {
        const restaurant = await this.prisma.restaurant.findUnique({
            where: {
                id
            }
        });
        if (!restaurant) {
            throw new Error('Restaurant not found');
        }
        if (userRole !== 'ADMIN' && restaurant.createdById !== userId) {
            throw new _common.ForbiddenException('You can only delete your own restaurants');
        }
        return this.prisma.restaurant.delete({
            where: {
                id
            }
        });
    }
    constructor(prisma){
        this.prisma = prisma;
    }
};
RestaurantService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _prismaservice.PrismaService === "undefined" ? Object : _prismaservice.PrismaService
    ])
], RestaurantService);

//# sourceMappingURL=restaurant.service.js.map