import { CallHandler, ExecutionContext, NestInterceptor } from '@nestjs/common';
export interface Response<T> {
    data: T;
}
export declare class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
    intercept(context: ExecutionContext, next: CallHandler): import("rxjs").Observable<{
        statusCode: any;
        message: any;
        data: any;
        metadata: any;
    }>;
}
