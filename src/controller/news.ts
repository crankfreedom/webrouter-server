import type { Request, Response } from 'express';
import { successRes } from '../utils/apiResponse.ts';
import { workerCnsa } from '../task/cnsa.ts';

// 启动查询
export async function controllerCheck(req: Request, res: Response) {
    // let { data } = req.body;
    workerCnsa()
    res.json(successRes({ message: 'hello Carrey!', data: {} }));
}
