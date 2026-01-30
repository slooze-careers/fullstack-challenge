"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RestaurantResolver", {
    enumerable: true,
    get: function() {
        return RestaurantResolver;
    }
});
const _graphql = require("@nestjs/graphql");
const _common = require("@nestjs/common");
const _restaurantservice = require("./restaurant.service");
const _restauranttype = require("./types/restaurant.type");
const _createrestaurantinput = require("./inputs/create-restaurant.input");
const _countrytype = require("../auth/types/country.type");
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
let RestaurantResolver = class RestaurantResolver {
    async restaurants(country, context) {
        const user = context.req.user;
        return this.restaurantService.getRestaurants(country, user?.sub, user?.role, user?.country);
    }
    async restaurant(id) {
        return this.restaurantService.getRestaurantById(id);
    }
    async createRestaurant(input, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.restaurantService.createRestaurant(input, user.sub, user.role);
    }
    async updateRestaurant(id, input, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        return this.restaurantService.updateRestaurant(id, input, user.sub, user.role);
    }
    async deleteRestaurant(id, context) {
        const user = context.req.user;
        if (!user) {
            throw new Error('Not authenticated');
        }
        await this.restaurantService.deleteRestaurant(id, user.sub, user.role);
        return true;
    }
    constructor(restaurantService){
        this.restaurantService = restaurantService;
    }
};
_ts_decorate([
    (0, _graphql.Query)(()=>[
            _restauranttype.RestaurantType
        ]),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('country', {
        type: ()=>_countrytype.CountryType,
        nullable: true
    })),
    _ts_param(1, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], RestaurantResolver.prototype, "restaurants", null);
_ts_decorate([
    (0, _graphql.Query)(()=>_restauranttype.RestaurantType, {
        nullable: true
    }),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('id', {
        type: ()=>_graphql.ID
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], RestaurantResolver.prototype, "restaurant", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_restauranttype.RestaurantType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('input')),
    _ts_param(1, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _createrestaurantinput.CreateRestaurantInput === "undefined" ? Object : _createrestaurantinput.CreateRestaurantInput,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], RestaurantResolver.prototype, "createRestaurant", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>_restauranttype.RestaurantType),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('id', {
        type: ()=>_graphql.ID
    })),
    _ts_param(1, (0, _graphql.Args)('input')),
    _ts_param(2, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _createrestaurantinput.CreateRestaurantInput === "undefined" ? Object : _createrestaurantinput.CreateRestaurantInput,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], RestaurantResolver.prototype, "updateRestaurant", null);
_ts_decorate([
    (0, _graphql.Mutation)(()=>Boolean),
    (0, _common.UseGuards)(_gqlauthguard.GqlAuthGuard),
    _ts_param(0, (0, _graphql.Args)('id', {
        type: ()=>_graphql.ID
    })),
    _ts_param(1, (0, _graphql.Context)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object
    ]),
    _ts_metadata("design:returntype", Promise)
], RestaurantResolver.prototype, "deleteRestaurant", null);
RestaurantResolver = _ts_decorate([
    (0, _graphql.Resolver)(()=>_restauranttype.RestaurantType),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _restaurantservice.RestaurantService === "undefined" ? Object : _restaurantservice.RestaurantService
    ])
], RestaurantResolver);

//# sourceMappingURL=restaurant.resolver.js.map