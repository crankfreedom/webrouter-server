import type { ApiResponse } from '../types';

class Response {
    code: string | undefined;
    message: string;
    data: any
    constructor({ code, message, data }: ApiResponse) {
        this.code = code;
        this.message = message;
        this.data = data;
    }
}

const successRes = ({ message, data, code }: ApiResponse) => {
    return new Response({ code: code || '000000', message: message || '请求成功!', data });
};
const failRes = ({ message, data, code }: ApiResponse) => {
    return new Response({ code: code || '000001', message: message || '请求失败!', data });
};

export { successRes, failRes };
