import { Router } from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
} from '../controllers/cartController.ts';
import { authenticateToken } from '../middleware/auth.ts';

const router = Router();

// All cart routes require authentication
router.use(authenticateToken);

router.get('/', getCart);
router.post('/add', addToCart);
router.patch('/update', updateCartItem);
// Note: remove and clear functionality is handled by updateCartItem (set quantity to 0)
// and checkout (clears cart after order placement)

export default router;
