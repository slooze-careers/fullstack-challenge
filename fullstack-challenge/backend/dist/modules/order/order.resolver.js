"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrderResolver", {
    enumerable: true,
    get: function() {
        return OrderResolver;
    }
});
const _graphql = require("@nestjs/graphql");
const _common = require("@nestjs/common");
const _orderservice = require("./order.service");
const _ordertype = require("./types/order.type");
const _createorderinput = require("./inputs/create-order.input");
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
let OrderResolver = class OrderResolver {
    async myOrders(context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.orderService.getOrders(user.sub, user.role, user.country);
    }
    async order(id, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.orderService.getOrderById(id, user.sub, user.role, user.country);
    }
    async createOrder(input, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.orderService.createOrder(user.sub, input, user.role, user.country);
    }
    async placeOrder(orderId, paymentMethodId, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.orderService.placeOrder(orderId, paymentMethodId, user.sub, user.role, user.country);
    }
    async cancelOrder(orderId, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.orderService.cancelOrder(orderId, user.sub, user.role, user.country);
    }
    constructor(orderService){
        this.orderService = orderService;
    }
};
_ts_decorate([
    (0, _graphql.Query)(()=>[
            _ordertype.OrderType
        ]),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], OrderResolver.prototype, "myOrders", null);
_ts_decorate([
    (0, _graphql.Query)(()=>_ordertype.OrderType, {
        nullable: true
    }),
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
], OrderResolver.prototype, "order", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_ordertype.OrderType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('input')),
    _ts_param(1, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createorderinput.CreateOrderInput === "undefined" ? Object : _createorderinput.CreateOrderInput,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], OrderResolver.prototype, "createOrder", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_ordertype.OrderType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('orderId', {
        type: ()=>_graphql.ID
    })),
    _ts_param(1, (0, _graphql.Args)('paymentMethodId', {
        type: ()=>_graphql.ID
    })),
    _ts_param(2, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], OrderResolver.prototype, "placeOrder", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_ordertype.OrderType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('orderId', {
        type: ()=>_graphql.ID
    })),
    _ts_param(1, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], OrderResolver.prototype, "cancelOrder", null);
OrderResolver = _ts_decorate([
    (0, _graphql.Resolver)(()=>_ordertype.OrderType),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _orderservice.OrderService === "undefined" ? Object : _orderservice.OrderService
    ])
], OrderResolver);

//# sourceMappingURL=order.resolver.js.map