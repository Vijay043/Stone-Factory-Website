import { Router } from 'express';
import { getTestimonials } from '../controllers/testimonials.controller.js';

const router = Router();
router.get('/:lang', getTestimonials);
export default router;
