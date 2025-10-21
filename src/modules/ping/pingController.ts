import type { Request, Response } from "express";

export default class PingController {
    public handle(req:Request, res:Response): Response<any, Record<string, any>> {
        return res.status(200).send('pong');
    }
}