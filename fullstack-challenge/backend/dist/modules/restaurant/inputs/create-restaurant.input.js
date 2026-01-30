"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateRestaurantInput", {
    enumerable: true,
    get: function() {
        return CreateRestaurantInput;
    }
});
const _graphql = require("@nestjs/graphql");
const _countrytype = require("../../auth/types/country.type");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let CreateRestaurantInput = class CreateRestaurantInput {
};
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", String)
], CreateRestaurantInput.prototype, "name", void 0);
_ts_decorate([
    (0, _graphql.Field)({
        nullable: true
    }),
    _ts_metadata("design:type", String)
], CreateRestaurantInput.prototype, "description", void 0);
_ts_decorate([
    (0, _graphql.Field)({
        nullable: true
    }),
    _ts_metadata("design:type", String)
], CreateRestaurantInput.prototype, "image", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_countrytype.CountryType),
    _ts_metadata("design:type", String)
], CreateRestaurantInput.prototype, "country", void 0);
CreateRestaurantInput = _ts_decorate([
    (0, _graphql.InputType)()
], CreateRestaurantInput);

//# sourceMappingURL=create-restaurant.input.js.map