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
    get OrderItemType () {
        return OrderItemType;
    },
    get OrderStatusType () {
        return OrderStatusType;
    },
    get OrderType () {
        return OrderType;
    }
});
const _graphql = require("@nestjs/graphql");
const _restauranttype = require("../../restaurant/types/restaurant.type");
const _menuitemtype = require("../../menu/types/menu-item.type");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
var OrderStatusType = /*#__PURE__*/ function(OrderStatusType) {
    OrderStatusType["PENDING"] = "PENDING";
    OrderStatusType["CONFIRMED"] = "CONFIRMED";
    OrderStatusType["DELIVERED"] = "DELIVERED";
    OrderStatusType["CANCELLED"] = "CANCELLED";
    return OrderStatusType;
}({});
(0, _graphql.registerEnumType)(OrderStatusType, {
    name: 'OrderStatus',
    description: 'Order status values'
});
let OrderItemType = class OrderItemType {
};
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], OrderItemType.prototype, "id", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], OrderItemType.prototype, "menuItemId", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_menuitemtype.MenuItemType),
    _ts_metadata("design:type", typeof _menuitemtype.MenuItemType === "undefined" ? Object : _menuitemtype.MenuItemType)
], OrderItemType.prototype, "menuItem", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", Number)
], OrderItemType.prototype, "quantity", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.Float),
    _ts_metadata("design:type", Number)
], OrderItemType.prototype, "price", void 0);
OrderItemType = _ts_decorate([
    (0, _graphql.ObjectType)()
], OrderItemType);
let OrderType = class OrderType {
};
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], OrderType.prototype, "id", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_restauranttype.RestaurantType),
    _ts_metadata("design:type", typeof _restauranttype.RestaurantType === "undefined" ? Object : _restauranttype.RestaurantType)
], OrderType.prototype, "restaurant", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>[
            OrderItemType
        ]),
    _ts_metadata("design:type", Array)
], OrderType.prototype, "orderItems", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.Float),
    _ts_metadata("design:type", Number)
], OrderType.prototype, "totalAmount", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>OrderStatusType),
    _ts_metadata("design:type", String)
], OrderType.prototype, "status", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], OrderType.prototype, "createdAt", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], OrderType.prototype, "updatedAt", void 0);
OrderType = _ts_decorate([
    (0, _graphql.ObjectType)()
], OrderType);

//# sourceMappingURL=order.type.js.map