import { Hono } from 'hono'
import newsRouter from './routes/news.ts'

const server = new Hono()

// JSON body 解析（Hono 内置，不需要中间件）
server.route('/news', newsRouter)

export default server
