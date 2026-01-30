"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuthResolver", {
    enumerable: true,
    get: function() {
        return AuthResolver;
    }
});
const _graphql = require("@nestjs/graphql");
const _common = require("@nestjs/common");
const _authservice = require("./auth.service");
const _usertype = require("./types/user.type");
const _logininput = require("./inputs/login.input");
const _registerinput = require("./inputs/register.input");
const _authpayloadtype = require("./types/auth-payload.type");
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
let AuthResolver = class AuthResolver {
    async login(input) {
        const user = await this.authService.validateUser(input.email, input.password);
        if (!user) {
            throw new Error('Invalid email or password');
        }
        return this.authService.login(user);
    }
    async register(input) {
        return this.authService.register(input.email, input.password, input.firstName, input.lastName, input.country);
    }
    async me(context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.authService.getUserById(user.sub);
    }
    constructor(authService){
        this.authService = authService;
    }
};
_ts_decorate([
    (0, _graphql.Mutation)(()=>_authpayloadtype.AuthPayloadType),
    _ts_param(0, (0, _graphql.Args)('input')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _logininput.LoginInput === "undefined" ? Object : _logininput.LoginInput
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthResolver.prototype, "login", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_authpayloadtype.AuthPayloadType),
    _ts_param(0, (0, _graphql.Args)('input')),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _registerinput.RegisterInput === "undefined" ? Object : _registerinput.RegisterInput
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthResolver.prototype, "register", null);
_ts_decorate([
    (0, _graphql.Query)(()=>_usertype.UserType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], AuthResolver.prototype, "me", null);
AuthResolver = _ts_decorate([
    (0, _graphql.Resolver)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _authservice.AuthService === "undefined" ? Object : _authservice.AuthService
    ])
], AuthResolver);

//# sourceMappingURL=auth.resolver.js.map