"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CountryType", {
    enumerable: true,
    get: function() {
        return CountryType;
    }
});
const _graphql = require("@nestjs/graphql");
var CountryType = /*#__PURE__*/ function(CountryType) {
    CountryType["INDIA"] = "INDIA";
    CountryType["AMERICA"] = "AMERICA";
    return CountryType;
}({});
(0, _graphql.registerEnumType)(CountryType, {
    name: 'Country',
    description: 'Countries supported in the application'
});

//# sourceMappingURL=country.type.js.map