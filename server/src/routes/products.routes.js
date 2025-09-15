import { Router } from 'express';
import { getProductsSection, getProducts } from '../controllers/products.controller.js';

const router = Router();
router.get('/section/:lang', getProductsSection);
router.get('/:lang', getProducts);
export default router;
