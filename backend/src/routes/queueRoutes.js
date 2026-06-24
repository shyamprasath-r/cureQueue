import { Router } from 'express';
import { queueController } from '../controllers/queueController.js';

const router = Router();

router.get('/', queueController.getState);
router.post('/tokens', queueController.addToken);
router.post('/call-next', queueController.callNext);
router.post('/call/:tokenNumber', queueController.callToken);
router.post('/consultation/:tokenNumber/start', queueController.startConsultation);
router.post('/consultation/:tokenNumber/complete', queueController.completeConsultation);
router.get('/tokens/:tokenNumber', queueController.getToken);
router.post('/reset', queueController.resetDay);

export default router;
