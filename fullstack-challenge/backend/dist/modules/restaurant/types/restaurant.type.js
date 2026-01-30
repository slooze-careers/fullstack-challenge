"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RestaurantType", {
    enumerable: true,
    get: function() {
        return RestaurantType;
    }
});
const _graphql = require("@nestjs/graphql");
const _countrytype = require("../../auth/types/country.type");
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
let RestaurantType = class RestaurantType {
};
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], RestaurantType.prototype, "id", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", String)
], RestaurantType.prototype, "name", void 0);
_ts_decorate([
    (0, _graphql.Field)({
        nullable: true
    }),
    _ts_metadata("design:type", String)
], RestaurantType.prototype, "description", void 0);
_ts_decorate([
    (0, _graphql.Field)({
        nullable: true
    }),
    _ts_metadata("design:type", String)
], RestaurantType.prototype, "image", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_countrytype.CountryType),
    _ts_metadata("design:type", String)
], RestaurantType.prototype, "country", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], RestaurantType.prototype, "createdAt", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], RestaurantType.prototype, "updatedAt", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>[
            _menuitemtype.MenuItemType
        ], {
        nullable: true
    }),
    _ts_metadata("design:type", Array)
], RestaurantType.prototype, "menuItems", void 0);
RestaurantType = _ts_decorate([
    (0, _graphql.ObjectType)()
], RestaurantType);

//# sourceMappingURL=restaurant.type.js.map