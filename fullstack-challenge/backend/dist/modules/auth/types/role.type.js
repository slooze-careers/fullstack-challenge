"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RoleType", {
    enumerable: true,
    get: function() {
        return RoleType;
    }
});
const _graphql = require("@nestjs/graphql");
var RoleType = /*#__PURE__*/ function(RoleType) {
    RoleType["ADMIN"] = "ADMIN";
    RoleType["MANAGER"] = "MANAGER";
    RoleType["MEMBER"] = "MEMBER";
    return RoleType;
}({});
(0, _graphql.registerEnumType)(RoleType, {
    name: 'Role',
    description: 'User roles in the application'
});

//# sourceMappingURL=role.type.js.map