"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UserType", {
    enumerable: true,
    get: function() {
        return UserType;
    }
});
const _graphql = require("@nestjs/graphql");
const _roletype = require("./role.type");
const _countrytype = require("./country.type");
const _paymentmethodtype = require("../../payment/types/payment-method.type");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let UserType = class UserType {
};
_ts_decorate([
    (0, _graphql.Field)(()=>_graphql.ID),
    _ts_metadata("design:type", String)
], UserType.prototype, "id", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", String)
], UserType.prototype, "email", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", String)
], UserType.prototype, "firstName", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", String)
], UserType.prototype, "lastName", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_roletype.RoleType),
    _ts_metadata("design:type", String)
], UserType.prototype, "role", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_countrytype.CountryType),
    _ts_metadata("design:type", String)
], UserType.prototype, "country", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], UserType.prototype, "createdAt", void 0);
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", typeof Date === "undefined" ? Object : Date)
], UserType.prototype, "updatedAt", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>[
            _paymentmethodtype.PaymentMethodType
        ], {
        nullable: true
    }),
    _ts_metadata("design:type", Array)
], UserType.prototype, "paymentMethods", void 0);
UserType = _ts_decorate([
    (0, _graphql.ObjectType)()
], UserType);

//# sourceMappingURL=user.type.js.map