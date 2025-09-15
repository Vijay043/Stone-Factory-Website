import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';

import uiRoutes from './routes/ui.routes.js';
import navRoutes from './routes/nav.routes.js';
import trustRoutes from './routes/trust.routes.js';
import processRoutes from './routes/process.routes.js';
import productsRoutes from './routes/products.routes.js';
import testimonialsRoutes from './routes/testimonials.routes.js';
import contactRoutes from './routes/contact.routes.js';
import footerRoutes from './routes/footer.routes.js';
import { httpErrorHandler } from './utils/http.js';

dotenv.config();

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/ui', uiRoutes);
app.use('/api/nav', navRoutes);
app.use('/api/trust', trustRoutes);
app.use('/api/process', processRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/testimonials', testimonialsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/footer', footerRoutes);

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.use(httpErrorHandler);

export default app;
