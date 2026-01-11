import express, {Request, Response} from 'express';
import {controllerCheck} from '../controller/news';

const router = express.Router();

// 启动查询
router.post('/check', function (req: Request, res: Response) {
    controllerCheck(req, res);
});

export default router;
