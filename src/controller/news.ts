import { Request, Response } from 'express';
import { successRes } from '../utils/apiResponse';
import { workerCheck } from '../task/news';

// 启动查询
export async function controllerCheck(req: Request, res: Response) {
    let { data } = req.body;
    res.json(successRes({ message: '获取商品列表成功!', data: {} }));
}
