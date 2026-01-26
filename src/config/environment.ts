// import OS from 'os';
import type { EnvConfig } from '../types/index.ts';

const development: EnvConfig = {
    ENV: 'development',
    IP: (function () {
        // const interfaces: any = OS.networkInterfaces();
        // if (!interfaces) return 'localhost';
        // for (const name of Object.keys(interfaces)) {
        //     // 跳过虚拟网卡和回环
        //     if (name.startsWith('utun') || name.startsWith('lo')) continue;
        //     for (const net of interfaces[name]) {
        //         if (net.family === 'IPv4' && !net.internal) {
        //             return net.address;
        //         }
        //     }
        // }
        return '127.0.0.1';
    })(),
    PORT: 3000,
};

const environment = development;

export default environment;
