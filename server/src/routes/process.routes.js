import { Router } from 'express';
import { getProcess } from '../controllers/process.controller.js';

const router = Router();
router.get('/:lang', getProcess);
export default router;
