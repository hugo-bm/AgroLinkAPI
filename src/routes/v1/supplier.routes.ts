import { Router } from 'express';
import { SupplierController } from '../../controllers/supplier.controller';
import { authMiddleware } from '../../middlewares/auth.middleware';

const router = Router();
const controller = new SupplierController();

router.get('/search', controller.search.bind(controller));
router.post('/', controller.create.bind(controller));
router.get('/:id', controller.getById.bind(controller));
router.patch('/', authMiddleware, controller.update.bind(controller));
router.delete('/', authMiddleware, controller.delete.bind(controller));

export { router as supplierRoutes };