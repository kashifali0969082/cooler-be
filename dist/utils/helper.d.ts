export declare class Helper {
    static hashPassword(password: string): Promise<string>;
    static comparePassword(password: string, userPassword: string): Promise<boolean>;
    static paginateResponse({ data, page, limit, }: {
        data: [Array<unknown>, number];
        page: number;
        limit: number;
    }): {
        data: unknown[];
        metaInfo: {
            totalRecords: number;
            itemsPerPage: number;
            currentPage: number;
            nextPage: number;
            prevPage: number;
            totalPages: number;
        };
    };
    static convertIntoUTCTime(dataString: number): Date;
    static generateOTP(): string;
}
