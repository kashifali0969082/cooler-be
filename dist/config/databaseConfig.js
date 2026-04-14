"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectionSource = void 0;
const config_1 = require("@nestjs/config");
const typeorm_1 = require("typeorm");
const load_env_1 = require("../load-env");
(0, load_env_1.loadAppEnv)();
const prod = process.env.NODE_ENV === 'production';
const dataSourceOptions = {
    type: 'postgres',
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT, 10) || 5432,
    username: process.env.DATABASE_USER_NAME,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    maxQueryExecutionTime: 1000,
    cache: false,
    logging: prod ? ['query', 'error', 'log'] : 'all',
    logger: 'advanced-console',
    entities: [__dirname + '/../**/entities/*.{ts,js}'],
    migrations: [__dirname + '/../**/migrations/**/*{.ts,.js}'],
    migrationsTableName: 'typeorm_migrations',
    synchronize: false,
};
exports.default = (0, config_1.registerAs)('typeorm', () => dataSourceOptions);
exports.connectionSource = new typeorm_1.DataSource(dataSourceOptions);
//# sourceMappingURL=databaseConfig.js.map