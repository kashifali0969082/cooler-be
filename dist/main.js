"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./load-env");
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const app_module_1 = require("./app.module");
const swagger_setup_1 = require("./swagger-setup");
const logger_service_1 = require("./shared/logger/logger.service");
const logging_interceptor_1 = require("./common/interceptors/logging.interceptor");
const env_1 = require("./common/constants/env");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        bufferLogs: true,
        snapshot: true,
    });
    app.enableCors({ origin: '*', credentials: true });
    app.setGlobalPrefix(env_1.globalPrefix);
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        errorHttpStatusCode: common_1.HttpStatus.UNPROCESSABLE_ENTITY,
        transform: true,
        dismissDefaultMessages: false,
        forbidNonWhitelisted: true,
        stopAtFirstError: true,
    }));
    app.useGlobalInterceptors(new logging_interceptor_1.LoggingInterceptor());
    if (!env_1.isDev) {
        app.enableShutdownHooks();
    }
    if (env_1.isDev)
        (0, swagger_setup_1.setupSwagger)(app);
    await app.listen(env_1.port, '0.0.0.0', async () => {
        app.useLogger(app.get(logger_service_1.LoggerService));
        const url = await app.getUrl();
        const logger = new common_1.Logger('NestApplication');
        logger.log(`server is running at : ${url}/api and port ${env_1.port}`);
        if (module.hot) {
            module.hot.accept();
            module.hot.dispose(() => app.close());
        }
    });
}
bootstrap();
//# sourceMappingURL=main.js.map