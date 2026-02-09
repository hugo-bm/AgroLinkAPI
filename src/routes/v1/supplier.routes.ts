import { Router } from 'express';
import { SupplierController } from '../../controllers/supplier.controller';
import { authMiddleware } from '../../middlewares/auth.middleware';

const router = Router();
const controller = new SupplierController();

// swagger schemas

/**
 * @openapi
 * components:
 *   schemas:
 *     Contact:
 *       type: object
 *       properties:
 *         phone:
 *           type: string
 *         whatsapp:
 *           type: string
 *           example: "11999999999"
 *         email:
 *           type: string
 *           format: email
 *         instagram:
 *           type: string
 *           example: "@agrolink"
 *         website:
 *           type: string
 *           format: uri
 *
 *     Address:
 *       type: object
 *       required:
 *         - street
 *         - shortDescription
 *         - city
 *         - state
 *       properties:
 *         street:
 *           type: string
 *         number:
 *           type: string
 *         noNumber:
 *           type: boolean
 *           example: false
 *         shortDescription:
 *           type: string
 *         city:
 *           type: string
 *         state:
 *           type: string
 *           example: "SP"
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     CreateSupplier:
 *       type: object
 *       required:
 *         - name
 *         - cnpj
 *         - password
 *         - description
 *         - contact
 *         - address
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *         cnpj:
 *           type: string
 *           example: "12345678000195"
 *         password:
 *           type: string
 *           minLength: 6
 *           maxLength: 8
 *           description: Alphanumeric password (6–8 characters)
 *         description:
 *           type: string
 *           minLength: 10
 *         contact:
 *           $ref: '#/components/schemas/Contact'
 *         address:
 *           $ref: '#/components/schemas/Address'
 */

/**
 * @openapi
 * components:
 *   schemas:
 *     UpdateSupplier:
 *       type: object
 *       properties:
 *         description:
 *           type: string
 *           minLength: 10
 *         contact:
 *           $ref: '#/components/schemas/Contact'
 *         address:
 *           $ref: '#/components/schemas/Address'
 */
/**
 * @openapi
 * components:
 *   schemas:
 *     SupplierResponse:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *         name:
 *           type: string
 *         cnpj:
 *           type: string
 *         description:
 *           type: string
 *         contact:
 *           $ref: '#/components/schemas/Contact'
 *         address:
 *           $ref: '#/components/schemas/Address'
 *         active:
 *           type: boolean
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 */

// routes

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