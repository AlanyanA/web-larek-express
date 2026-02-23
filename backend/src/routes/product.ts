import { Router } from 'express';
import { getProducts, createProduct } from '../controllers/product';
import productRouteValidator from '../middlewares/productValidating';

const router = Router();

router.get('/', getProducts);
router.post('/', productRouteValidator, createProduct);

export default router;