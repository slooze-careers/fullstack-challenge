"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrderModule", {
    enumerable: true,
    get: function() {
        return OrderModule;
    }
});
const _common = require("@nestjs/common");
const _orderresolver = require("./order.resolver");
const _orderservice = require("./order.service");
const _prismaservice = require("../../common/services/prisma.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let OrderModule = class OrderModule {
};
OrderModule = _ts_decorate([
    (0, _common.Module)({
        providers: [
            _orderresolver.OrderResolver,
            _orderservice.OrderService,
            _prismaservice.PrismaService
        ],
        exports: [
            _orderservice.OrderService
        ]
    })
], OrderModule);

//# sourceMappingURL=order.module.js.map