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
    get CountryGuard () {
        return CountryGuard;
    },
    get RoleGuard () {
        return RoleGuard;
    }
});
const _common = require("@nestjs/common");
const _graphql = require("@nestjs/graphql");
const _client = require("@prisma/client");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let RoleGuard = class RoleGuard {
    canActivate(context) {
        const ctx = _graphql.GqlExecutionContext.create(context);
        const request = ctx.getContext().req;
        const user = request.user;
        if (!user) {
            throw new _common.ForbiddenException('User not authenticated');
        }
        if (!this.requiredRoles.includes(user.role)) {
            throw new _common.ForbiddenException(`This action requires one of these roles: ${this.requiredRoles.join(', ')}`);
        }
        return true;
    }
    constructor(requiredRoles){
        this.requiredRoles = requiredRoles;
    }
};
RoleGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Array
    ])
], RoleGuard);
let CountryGuard = class CountryGuard {
    canActivate(context) {
        const ctx = _graphql.GqlExecutionContext.create(context);
        const request = ctx.getContext().req;
        const user = request.user;
        const args = ctx.getArgs();
        if (!user) {
            throw new _common.ForbiddenException('User not authenticated');
        }
        // If user is admin, allow access to all countries
        if (user.role === _client.Role.ADMIN) {
            return true;
        }
        // For manager and member, restrict to their country
        if (args.country && args.country !== user.country) {
            throw new _common.ForbiddenException(`You can only access data from ${user.country}`);
        }
        return true;
    }
};
CountryGuard = _ts_decorate([
    (0, _common.Injectable)()
], CountryGuard);

//# sourceMappingURL=role.guard.js.map