import { Router } from 'express';
import productsRouter from '#api/v1/routes/products.js';

const router = Router();

router.use('/products', productsRouter);

export default router;
