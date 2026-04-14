"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResponseInterceptor = void 0;
const class_validator_1 = require("class-validator");
const rxjs_1 = require("rxjs");
function isPaginatedListPayload(data) {
    if (data === null || typeof data !== 'object' || Array.isArray(data)) {
        return false;
    }
    const d = data;
    return 'lastPage' in d && (0, class_validator_1.isArray)(d.data);
}
class ResponseInterceptor {
    intercept(context, next) {
        const call$ = next.handle();
        const response = context.switchToHttp().getResponse();
        const request = context.switchToHttp().getRequest();
        return call$.pipe((0, rxjs_1.map)((data) => {
            var _a, _b;
            const payload = isPaginatedListPayload(data)
                ? data
                : (0, class_validator_1.isArray)(data === null || data === void 0 ? void 0 : data.data)
                    ? data.data
                    : (_b = (_a = data === null || data === void 0 ? void 0 : data.data) !== null && _a !== void 0 ? _a : data) !== null && _b !== void 0 ? _b : null;
            return {
                statusCode: (data === null || data === void 0 ? void 0 : data.status) || response.statusCode,
                message: (data === null || data === void 0 ? void 0 : data.message)
                    ? data === null || data === void 0 ? void 0 : data.message
                    : request.method === 'POST'
                        ? 'Record saved successfully. ✅'
                        : request.method === 'PATCH' || request.method === 'PUT'
                            ? 'Record updated successfully. ✅'
                            : request.method === 'DELETE'
                                ? 'Record deleted successfully. 🗑️'
                                : 'Operation successful. ✔️',
                data: payload,
                metadata: data === null || data === void 0 ? void 0 : data.metaInfo,
            };
        }));
    }
}
exports.ResponseInterceptor = ResponseInterceptor;
//# sourceMappingURL=response.interceptor.js.map