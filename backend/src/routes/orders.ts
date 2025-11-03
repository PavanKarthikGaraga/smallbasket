import { Router } from 'express';
import {
  getOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController.ts';
import { authenticateToken } from '../middleware/auth.ts';

const router = Router();

// All order routes require authentication
router.use(authenticateToken);

router.get('/', getOrders);
// Note: Order creation is handled by cart checkout
router.get('/:id', getOrderById);
router.patch('/:id/cancel', updateOrderStatus); // Cancel by updating status to CANCELLED

export default router;
