import { Router } from 'express';
import { getUI } from '../controllers/ui.controller.js';

const router = Router();
router.get('/:lang', getUI);
export default router;
