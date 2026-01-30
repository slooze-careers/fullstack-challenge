"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GqlAuthGuard", {
    enumerable: true,
    get: function() {
        return GqlAuthGuard;
    }
});
const _common = require("@nestjs/common");
const _graphql = require("@nestjs/graphql");
const _passport = require("@nestjs/passport");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let GqlAuthGuard = class GqlAuthGuard extends (0, _passport.AuthGuard)('jwt') {
    getRequest(context) {
        const ctx = _graphql.GqlExecutionContext.create(context);
        return ctx.getContext().req;
    }
};
GqlAuthGuard = _ts_decorate([
    (0, _common.Injectable)()
], GqlAuthGuard);

//# sourceMappingURL=gql-auth.guard.js.map