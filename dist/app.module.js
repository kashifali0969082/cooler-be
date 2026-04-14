"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const path_1 = require("path");
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const throttler_1 = require("@nestjs/throttler");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const config_1 = require("@nestjs/config");
const throttler_2 = require("@nestjs/throttler");
const env_paths_1 = require("./env-paths");
const typeorm_1 = require("@nestjs/typeorm");
const admin_module_1 = require("./modules/admin/admin.module");
const items_module_1 = require("./modules/items/items.module");
const orders_module_1 = require("./modules/orders/orders.module");
const mail_module_1 = require("./modules/mail/mail.module");
const newsletter_module_1 = require("./modules/newsletter/newsletter.module");
const shared_module_1 = require("./shared/shared.module");
const projectRoot = (0, env_paths_1.getProjectRoot)();
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                envFilePath: [
                    (0, path_1.join)(projectRoot, '.env'),
                    (0, path_1.join)(projectRoot, `.env.${process.env.NODE_ENV || 'development'}`),
                ],
            }),
            throttler_2.ThrottlerModule.forRoot([
                {
                    limit: 200,
                    ttl: 60000,
                },
            ]),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'postgres',
                    host: config.get('DATABASE_HOST'),
                    port: parseInt(config.get('DATABASE_PORT'), 10),
                    username: config.get('DATABASE_USER_NAME'),
                    password: config.get('DATABASE_PASSWORD'),
                    database: config.get('DATABASE_NAME'),
                    autoLoadEntities: true,
                    synchronize: config.get('DB_SYNCHRONIZE') === 'true',
                    logging: config.get('DB_LOGGING') === '["error"]',
                }),
            }),
            admin_module_1.AdminModule,
            items_module_1.ItemsModule,
            orders_module_1.OrdersModule,
            mail_module_1.MailModule,
            newsletter_module_1.NewsletterModule,
            shared_module_1.SharedModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
            {
                provide: core_1.APP_GUARD,
                useClass: throttler_1.ThrottlerGuard,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map