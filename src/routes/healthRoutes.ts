import Express from 'express';
import healthsController from '../healthsController.js';

const router = Express.Router();

router.get('/', healthsController.index);

export default router;
