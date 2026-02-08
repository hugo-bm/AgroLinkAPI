import { Router } from 'express';
import { SupplierController } from '../../controllers/supplier.controller';
import { authMiddleware } from '../../middlewares/auth.middleware';

const router = Router();
const controller = new SupplierController();
/**
 * @openapi
 * /supplier/search:
 *   get:
 *     tags:
 *       - Supplier
 *     summary: Search suppliers by term
 *     description: Search suppliers by name, description or city
 *     parameters:
 *       - in: query
 *         name: term
 *         required: true
 *         schema:
 *           type: string
 *         description: Search term to match suppliers
 *     responses:
 *       200:
 *         description: Suppliers found
 *       400:
 *         description: Invalid search term
 */
router.get('/search', controller.search.bind(controller));

/**
 * @openapi
 * /supplier:
 *   post:
 *     tags:
 *       - Supplier
 *     summary: Create a new supplier
 *     description: Register a new agricultural supplier
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateSupplier'
 *     responses:
 *       201:
 *         description: Supplier created successfully
 *       400:
 *         description: Validation error
 *       409:
 *         description: Supplier already exists
 */
router.post('/', controller.create.bind(controller));

/**
 * @openapi
 * /supplier/{id}:
 *   get:
 *     tags:
 *       - Supplier
 *     summary: Get supplier by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Supplier found
 *       404:
 *         description: Supplier not found
 */
router.get('/:id', controller.getById.bind(controller));

/**
 * @openapi
 * /supplier:
 *   patch:
 *     tags:
 *       - Supplier
 *     summary: Update supplier data
 *     description: Update supplier contact, address or description
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateSupplier'
 *     responses:
 *       200:
 *         description: Supplier updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Supplier not found
 */
router.patch('/', authMiddleware, controller.update.bind(controller));

/**
 * @openapi
 * /supplier:
 *   delete:
 *     tags:
 *       - Supplier
 *     summary: Deactivate supplier
 *     description: Soft delete supplier (mark as inactive)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       204:
 *         description: Supplier deactivated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Supplier not found
 */
router.delete('/', authMiddleware, controller.delete.bind(controller));

export { router as supplierRoutes };