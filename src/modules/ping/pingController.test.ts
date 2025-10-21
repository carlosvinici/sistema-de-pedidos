import {describe, expect, jest, test} from '@jest/globals';
import PingController from './pingController.js';
import request from "supertest";
import { app } from '../../app/server.js';

describe('module - ping', () => {
    test('unit - ping - 200 - pong', () => {
        const statusMock = jest.fn().mockReturnThis();
        const sendMock = jest.fn().mockReturnThis();
    
        const res = { status: statusMock, send: sendMock } as any;
        const req = {} as any;
    
        const controller = new PingController();
    
        controller.handle(req, res);
    
        expect(statusMock).toHaveBeenCalledWith(200);
        expect(sendMock).toHaveBeenCalledWith('pong');
    });

    test('e2e - ping - 200 - pong', async () => {
        const response = await request(app).get("/ping");
        expect(response.status).toBe(200);
        expect(response.text).toBe("pong");
    });
});