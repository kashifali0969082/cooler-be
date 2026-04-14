"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiErrorDecorator = ApiErrorDecorator;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const error_dto_1 = require("../dto/error.dto");
function ApiErrorDecorator(statusCode, message, description, options) {
    return (0, common_1.applyDecorators)((0, swagger_1.ApiResponse)({
        ...options,
        status: statusCode,
        description: description,
        schema: {
            default: {
                message: message,
                statusCode: statusCode,
            },
            type: (0, swagger_1.getSchemaPath)(error_dto_1.ErrorDTO),
        },
    }));
}
//# sourceMappingURL=error.decorator.js.map