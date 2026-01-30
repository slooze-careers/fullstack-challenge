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
    get ROLES_KEY () {
        return ROLES_KEY;
    },
    get RequireRoles () {
        return RequireRoles;
    }
});
const _common = require("@nestjs/common");
const _roleguard = require("./role.guard");
const ROLES_KEY = 'roles';
function RequireRoles(...roles) {
    return (0, _common.applyDecorators)((0, _common.SetMetadata)(ROLES_KEY, roles), (0, _common.UseGuards)(_roleguard.RoleGuard));
}

//# sourceMappingURL=roles.decorator.js.map