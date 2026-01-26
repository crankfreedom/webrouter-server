import Axios from 'axios';
import Fingerprint from './fingerprint.ts';

const FP = new Fingerprint();

const Request = Axios.create({
    // httpAgent: FP.createHttpAgent(),
    // httpsAgent: FP.createHttpsAgent(),
    timeout: 30 * 60 * 1000,
    // decompress: true,
});

// 请求拦截器
Request.interceptors.request.use(requestInter, err);
// 请求处理
function requestInter(options: any) {
    const headers = FP.createHttpHeaders()
    options.headers['User-Agent'] = headers.UserAgent
    options.headers['Accept'] = headers.Accept
    options.headers['Accept-Language'] = headers.AcceptLanguage
    options.headers['Accept-Encoding'] = headers.AcceptEncoding
    options.headers['Connection'] = headers.Connection
    options.headers['Upgrade-Insecure-Requests'] = headers.UpgradeInsecureRequests
    options.headers['Cache-Control'] = headers.CacheControl
    options.headers['Pragma'] = headers.Pragma
    options.headers['Referer'] = options.baseURL
    return options;
}

// 响应拦截器
Request.interceptors.response.use(responseInter, err);

// 返回处理
function responseInter(response: any) {
    return response || null
}

// 错误处理
function err(error: any) {
    return Promise.reject(error);
}

async function sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function RequestWithRetry(data: any = {}, retries = 3): Promise<any> {
    try {
        const res = await Request({ ...data });
        console.log(`Response status: ${res.status}`);
        // 正常返回 HTML
        if (res.status === 200 && typeof res.data === "string") return res;
        // 403 / 503 等防护页面
        if (res.status === 403 || res.status === 503) throw new Error(`Blocked: ${res.status}`);
        throw new Error(`Bad status: ${res.status}`);
    } catch (err: any) {
        if (retries <= 0) throw err;
        if (["ECONNRESET", "ETIMEDOUT"].includes(err.code) || err.message?.includes("Blocked")) {
            console.log(`retry ${4 - retries}/3`);
            await sleep(1000 + Math.random() * 2000); // 随机退避
            return RequestWithRetry(data, retries - 1);
        }
        throw err;
    }
}


export { Request, RequestWithRetry }
