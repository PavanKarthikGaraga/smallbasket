import { Router } from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  checkout,
} from '../controllers/cartController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// All cart routes require authentication
router.use(authenticateToken);

router.get('/', getCart);
router.post('/', addToCart);
router.patch('/', updateCartItem);
router.post('/checkout', checkout);

export default router;
