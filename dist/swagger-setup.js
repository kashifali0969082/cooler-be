"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setupSwagger = setupSwagger;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const swagger_decorator_1 = require("./common/decorators/swagger.decorator");
const env_1 = require("./common/constants/env");
function setupSwagger(app) {
    const documentBuilder = new swagger_1.DocumentBuilder()
        .setTitle(env_1.appName)
        .setDescription(`${env_1.appName} API document`)
        .setVersion('1.0');
    documentBuilder.addSecurity(swagger_decorator_1.API_SECURITY_AUTH, {
        description: 'Auth',
        type: 'apiKey',
        in: 'header',
        name: 'Authorization',
    });
    const document = swagger_1.SwaggerModule.createDocument(app, documentBuilder.build(), {
        ignoreGlobalPrefix: false,
    });
    swagger_1.SwaggerModule.setup(env_1.swaggerPath, app, document);
    const logger = new common_1.Logger('SwaggerModule');
    logger.log(`Swagger Document running on http://localhost:${env_1.port}/${env_1.swaggerPath}`);
}
//# sourceMappingURL=swagger-setup.js.map