import { Router } from 'express';
import { getContact, submitContact } from '../controllers/contact.controller.js';

const router = Router();
router.get('/:lang', getContact);
router.post('/', submitContact);
export default router;
