"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
require("reflect-metadata");
const _core = require("@nestjs/core");
const _appmodule = require("./modules/app/app.module");
async function bootstrap() {
    const app = await _core.NestFactory.create(_appmodule.AppModule);
    app.enableCors({
        origin: [
            'http://localhost:3000',
            'http://localhost:3001'
        ],
        credentials: true
    });
    await app.listen(4000, ()=>{
        console.log('🚀 GraphQL Server running on http://localhost:4000/graphql');
    });
}
bootstrap().catch((err)=>{
    console.error('Failed to start server:', err);
    process.exit(1);
});

//# sourceMappingURL=main.js.map