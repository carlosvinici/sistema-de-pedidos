import { Router } from 'express';
import PingController from '../../modules/ping/pingController.js'

export const routes = Router();

const pingController = new PingController();
const ping = routes.get('/ping', pingController.handle);

export { ping }