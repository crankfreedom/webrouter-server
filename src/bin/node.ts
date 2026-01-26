import { serve } from "@hono/node-server"
import app from "../server.ts"
import OS from 'os';


function getLocalAddress() {
    const interfaces: any = OS.networkInterfaces();
    if (!interfaces) return 'localhost';
    for (const name of Object.keys(interfaces)) {
        // 跳过虚拟网卡和回环
        if (name.startsWith('utun') || name.startsWith('lo')) continue;
        for (const net of interfaces[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return '127.0.0.1';
}

const localAddress = getLocalAddress();
console.log(`Server running at http://${localAddress}:3000`)

serve({ fetch: app.fetch, port: 3000 })
