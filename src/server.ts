import express, { Request, Response } from 'express';
import newsRouter from './routes/news';

const server = express();

server.use(express.json());

server.use('/news', newsRouter);

export default server;
