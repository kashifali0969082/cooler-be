"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Helper = void 0;
const bcrypt = require("bcrypt");
class Helper {
    static async hashPassword(password) {
        const saltOrRounds = 10;
        const hash = await bcrypt.hash(password, saltOrRounds);
        return hash;
    }
    static async comparePassword(password, userPassword) {
        if (!password || !userPassword) {
            console.error(`Invalid arguments for comparePassword: password is "${password}", userPassword is "${userPassword}"`);
            return false;
        }
        const compare = bcrypt.compareSync(password, userPassword);
        return compare;
    }
    static paginateResponse({ data, page, limit, }) {
        const [result, total] = data;
        const totalPages = Math.ceil(total / limit);
        const nextPage = page + 1 > totalPages ? null : page + 1;
        const prevPage = page - 1 < 1 ? null : page - 1;
        return {
            data: [...result],
            metaInfo: {
                totalRecords: total,
                itemsPerPage: result.length,
                currentPage: page,
                nextPage: nextPage,
                prevPage: prevPage,
                totalPages: totalPages,
            },
        };
    }
    static convertIntoUTCTime(dataString) {
        const timestamp = dataString * 1000;
        const date = new Date(timestamp);
        return date;
    }
    static generateOTP() {
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        return otp;
    }
}
exports.Helper = Helper;
//# sourceMappingURL=helper.js.map