"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PaymentResolver", {
    enumerable: true,
    get: function() {
        return PaymentResolver;
    }
});
const _graphql = require("@nestjs/graphql");
const _common = require("@nestjs/common");
const _paymentservice = require("./payment.service");
const _paymentmethodtype = require("./types/payment-method.type");
const _createpaymentmethodinput = require("./inputs/create-payment-method.input");
const _gqlauthguard = require("../../common/guards/gql-auth.guard");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let PaymentResolver = class PaymentResolver {
    async myPaymentMethods(context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.paymentService.getPaymentMethods(user.sub);
    }
    async createPaymentMethod(input, userId, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        const targetUserId = userId || user.sub;
        // Non-admin users can only create payment methods for themselves
        if (user.role !== 'ADMIN' && targetUserId !== user.sub) {
            throw new Error('You can only create payment methods for yourself');
        }
        return this.paymentService.createPaymentMethod(targetUserId, input, user.role);
    }
    async updatePaymentMethod(id, input, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.paymentService.updatePaymentMethod(id, user.sub, input, user.role);
    }
    async deletePaymentMethod(id, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        await this.paymentService.deletePaymentMethod(id, user.sub, user.role);
        return true;
    }
    constructor(paymentService){
        this.paymentService = paymentService;
    }
};
_ts_decorate([
    (0, _graphql.Query)(()=>[
            _paymentmethodtype.PaymentMethodType
        ]),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentResolver.prototype, "myPaymentMethods", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_paymentmethodtype.PaymentMethodType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('input')),
    _ts_param(1, (0, _graphql.Args)('userId', {
        type: ()=>_graphql.ID,
        nullable: true
    })),
    _ts_param(2, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createpaymentmethodinput.CreatePaymentMethodInput === "undefined" ? Object : _createpaymentmethodinput.CreatePaymentMethodInput,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentResolver.prototype, "createPaymentMethod", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_paymentmethodtype.PaymentMethodType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('id', {
        type: ()=>_graphql.ID
    })),
    _ts_param(1, (0, _graphql.Args)('input')),
    _ts_param(2, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _createpaymentmethodinput.CreatePaymentMethodInput === "undefined" ? Object : _createpaymentmethodinput.CreatePaymentMethodInput,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentResolver.prototype, "updatePaymentMethod", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>Boolean),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('id', {
        type: ()=>_graphql.ID
    })),
    _ts_param(1, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], PaymentResolver.prototype, "deletePaymentMethod", null);
PaymentResolver = _ts_decorate([
    (0, _graphql.Resolver)(()=>_paymentmethodtype.PaymentMethodType),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _paymentservice.PaymentService === "undefined" ? Object : _paymentservice.PaymentService
    ])
], PaymentResolver);

//# sourceMappingURL=payment.resolver.js.map