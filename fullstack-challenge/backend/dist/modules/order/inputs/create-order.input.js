"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get CreateOrderInput () {
        return CreateOrderInput;
    },
    get OrderItemInput () {
        return OrderItemInput;
    }
});
const _graphql = require("@nestjs/graphql");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let OrderItemInput = class OrderItemInput {
};
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], OrderItemInput.prototype, "menuItemId", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", Number)
], OrderItemInput.prototype, "quantity", void 0);
OrderItemInput = _ts_decorate([
    (0, _graphql.InputType)()
], OrderItemInput);
let CreateOrderInput = class CreateOrderInput {
};
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], CreateOrderInput.prototype, "restaurantId", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>[
            OrderItemInput
        ]),
    _ts_metadata("design:type", Array)
], CreateOrderInput.prototype, "items", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID, {
        nullable: true
    }),
    _ts_metadata("design:type", String)
], CreateOrderInput.prototype, "paymentMethodId", void 0);
CreateOrderInput = _ts_decorate([
    (0, _graphql.InputType)()
], CreateOrderInput);

//# sourceMappingURL=create-order.input.js.map