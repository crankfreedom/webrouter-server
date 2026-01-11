#!/usr/bin/env node

/**
 * 创建 http 服务
 */
import app from '../server';
import http from 'http';
import Environment from '../config/environment';

const { IP, PORT } = Environment;

app.set('host', IP);
app.set('port', PORT);
const server = http.createServer(app);
server.listen(PORT);
server.on('error', err => console.log('server error: ', err));
server.on('listening', () => {
    const addr: any = server.address();
    const bind = typeof addr === 'string' ? 'pipe ' + addr : 'port ' + addr.port;
    console.log('Listening onaddr ' + addr);
    console.log('Listening on ' + bind);
});
