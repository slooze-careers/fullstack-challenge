"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthPayloadType", {
    enumerable: true,
    get: function() {
        return AuthPayloadType;
    }
});
const _graphql = require("@nestjs/graphql");
const _usertype = require("./user.type");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let AuthPayloadType = class AuthPayloadType {
};
_ts_decorate([
    (0, _graphql.Field)(),
    _ts_metadata("design:type", String)
], AuthPayloadType.prototype, "access_token", void 0);
_ts_decorate([
    (0, _graphql.Field)(()=>_usertype.UserType),
    _ts_metadata("design:type", typeof _usertype.UserType === "undefined" ? Object : _usertype.UserType)
], AuthPayloadType.prototype, "user", void 0);
AuthPayloadType = _ts_decorate([
    (0, _graphql.ObjectType)()
], AuthPayloadType);

//# sourceMappingURL=auth-payload.type.js.map