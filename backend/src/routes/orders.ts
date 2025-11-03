import { Router } from 'express';
import {
  getOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All order routes require authentication
router.use(authenticateToken);

router.get('/', getOrders);
router.get('/:id', getOrderById);
router.post('/:id/status', updateOrderStatus);

export default router;
