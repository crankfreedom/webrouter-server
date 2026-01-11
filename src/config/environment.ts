import OS from 'os';
import type { EnvConfig } from '../types';

const development: EnvConfig = {
    ENV: 'development',
    IP: (function () {
        const interfaces = OS.networkInterfaces();
        const IPv4 = interfaces?.WLAN?.find(addr => addr.family == 'IPv4')?.address;
        return IPv4 || 'localhost';
    })(),
    PORT: 3000,
};

const environment = development;

export default environment;
