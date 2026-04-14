"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.jwtExpiry = exports.isTest = exports.isDev = exports.swaggerPath = exports.isSwagger = exports.appName = exports.globalPrefix = exports.port = exports.APP_NAME = void 0;
exports.APP_NAME = process.env.APP_NAME || 'app';
exports.port = parseInt(process.env.PORT, 10) || 3002;
exports.globalPrefix = process.env.GLOBAL_PREFIX || 'api';
exports.appName = process.env.APP_NAME || 'app';
exports.isSwagger = process.env.SWAGGER_ENABLE;
exports.swaggerPath = process.env.SWAGGER_PATH || 'docs';
exports.isDev = process.env.NODE_ENV === 'development';
exports.isTest = !!process.env.TEST;
exports.jwtExpiry = process.env.JWT_EXPIRY;
//# sourceMappingURL=env.js.map