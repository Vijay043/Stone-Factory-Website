import { Router } from 'express';
import { getNav } from '../controllers/nav.controller.js';

const router = Router();
router.get('/:lang', getNav);
export default router;