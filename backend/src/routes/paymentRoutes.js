import { Router } from 'express';
import { authenticate } from '../middleware/authMiddleware.js';
import { createOrder, verifyPayment } from '../controllers/paymentController.js';

const router = Router();
router.use(authenticate);
router.post('/order', createOrder);
router.post('/verify', verifyPayment);

export default router;