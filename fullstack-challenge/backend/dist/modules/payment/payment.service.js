"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PaymentService", {
    enumerable: true,
    get: function() {
        return PaymentService;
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
let PaymentService = class PaymentService {
    async getPaymentMethods(userId) {
        return this.prisma.paymentMethod.findMany({
            where: {
                userId
            }
        });
    }
    async createPaymentMethod(userId, input, userRole) {
        // Check if card already exists
        const existing = await this.prisma.paymentMethod.findUnique({
            where: {
                userId_cardNumber: {
                    userId,
                    cardNumber: input.cardNumber
                }
            }
        });
        if (existing) {
            throw new Error('Payment method already exists');
        }
        // If this is the default, remove default from others
        if (input.isDefault) {
            await this.prisma.paymentMethod.updateMany({
                where: {
                    userId,
                    isDefault: true
                },
                data: {
                    isDefault: false
                }
            });
        }
        return this.prisma.paymentMethod.create({
            data: {
                userId,
                ...input
            }
        });
    }
    async updatePaymentMethod(id, userId, input, userRole) {
        if (userRole !== 'ADMIN') {
            throw new _common.ForbiddenException('Only admins can update payment methods');
        }
        const paymentMethod = await this.prisma.paymentMethod.findUnique({
            where: {
                id
            }
        });
        if (!paymentMethod) {
            throw new Error('Payment method not found');
        }
        // If setting as default, remove default from others
        if (input.isDefault) {
            await this.prisma.paymentMethod.updateMany({
                where: {
                    userId: paymentMethod.userId,
                    isDefault: true
                },
                data: {
                    isDefault: false
                }
            });
        }
        return this.prisma.paymentMethod.update({
            where: {
                id
            },
            data: input
        });
    }
    async deletePaymentMethod(id, userId, userRole) {
        if (userRole !== 'ADMIN') {
            throw new _common.ForbiddenException('Only admins can delete payment methods');
        }
        const paymentMethod = await this.prisma.paymentMethod.findUnique({
            where: {
                id
            }
        });
        if (!paymentMethod) {
            throw new Error('Payment method not found');
        }
        return this.prisma.paymentMethod.delete({
            where: {
                id
            }
        });
    }
    constructor(prisma){
        this.prisma = prisma;
    }
};
PaymentService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _prismaservice.PrismaService === "undefined" ? Object : _prismaservice.PrismaService
    ])
], PaymentService);

//# sourceMappingURL=payment.service.js.map