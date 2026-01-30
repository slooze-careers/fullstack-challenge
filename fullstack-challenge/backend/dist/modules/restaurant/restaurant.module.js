"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RestaurantModule", {
    enumerable: true,
    get: function() {
        return RestaurantModule;
    }
});
const _common = require("@nestjs/common");
const _restaurantresolver = require("./restaurant.resolver");
const _restaurantservice = require("./restaurant.service");
const _prismaservice = require("../../common/services/prisma.service");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let RestaurantModule = class RestaurantModule {
};
RestaurantModule = _ts_decorate([
    (0, _common.Module)({
        providers: [
            _restaurantresolver.RestaurantResolver,
            _restaurantservice.RestaurantService,
            _prismaservice.PrismaService
        ],
        exports: [
            _restaurantservice.RestaurantService
        ]
    })
], RestaurantModule);

//# sourceMappingURL=restaurant.module.js.map