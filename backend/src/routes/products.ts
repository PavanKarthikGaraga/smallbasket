import { Router } from 'express';
import {
  getProducts,
  getProductById,
  getCategories,
  createProduct,
  updateProduct,
} from '../controllers/productController.ts';
import { authenticateToken, requireRole } from '../middleware/auth.ts';

const router = Router();

// Public routes
router.get('/', getProducts);
router.get('/categories', getCategories);
router.get('/:id', getProductById);

// Admin only routes
router.post('/', authenticateToken, requireRole(['admin']), createProduct);
router.patch('/:id', authenticateToken, requireRole(['admin']), updateProduct);

export default router;
