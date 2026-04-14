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
            const payload = isPaginatedListPayload(data)
                ? data
                : (0, class_validator_1.isArray)(data?.data)
                    ? data.data
                    : data?.data ?? data ?? null;
            return {
                statusCode: data?.status || response.statusCode,
                message: data?.message
                    ? data?.message
                    : request.method === 'POST'
                        ? 'Record saved successfully. ✅'
                        : request.method === 'PATCH' || request.method === 'PUT'
                            ? 'Record updated successfully. ✅'
                            : request.method === 'DELETE'
                                ? 'Record deleted successfully. 🗑️'
                                : 'Operation successful. ✔️',
                data: payload,
                metadata: data?.metaInfo,
            };
        }));
    }
}
exports.ResponseInterceptor = ResponseInterceptor;
//# sourceMappingURL=response.interceptor.js.map