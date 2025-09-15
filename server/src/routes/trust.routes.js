import { Router } from 'express';
import { getTrust } from '../controllers/trust.controller.js';

const router = Router();
router.get('/:lang', getTrust);
export default router;
