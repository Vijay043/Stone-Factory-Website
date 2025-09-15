import { Router } from 'express';
import { getFooter } from '../controllers/footer.controller.js';

const router = Router();
router.get('/:lang', getFooter);
export default router;
