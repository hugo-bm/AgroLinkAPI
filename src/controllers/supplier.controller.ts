import { Request, Response, NextFunction } from 'express';
import { SupplierService } from '../services/supplier.service';
import { assertAuthenticated } from '../shared/helpers/assertAuthenticated.helper';
import { createSupplierSchema, updateSupplierSchema } from '../schemas/supplier.schema';

export class SupplierController {
  constructor(
    private readonly service = new SupplierService()
  ) { }

  async create(req: Request, res: Response, next: NextFunction) {

    const result = createSupplierSchema.safeParse(req.body);
    if (!result.success) {
      throw result.error;
    }
    const supplier = await this.service.create(result.data);
    return res.status(201).json(supplier);
  }

  async getById(req: Request, res: Response) {
    const id = Array.isArray(req.params.id)
      ? req.params.id[0]
      : req.params.id;
    const supplier = await this.service.getById(id);
    return res.json(supplier);
  }

  async search(req: Request, res: Response) {
    const term = String(req.query.term || '').trim();

    if (!term) {
      return res.status(400).json({
        message: 'Search term is required'
      });
    }

    const page = Number(req.query.page) || 1;
    const limit = Math.min(Number(req.query.limit) || 10, 50);

    const suppliers = await this.service.search(term, page, limit);

    return res.json({
      data: suppliers,
      page,
      limit
    });
  }

  async update(req: Request, res: Response, next: NextFunction) {
    assertAuthenticated(req)
    const result = updateSupplierSchema.safeParse(req.body);
    if(!result.success) {
      throw result.error;
    }
    const supplier = await this.service.update(
      req.user.id,
      result.data
    );

    return res.json(supplier);
  }

  async delete(req: Request, res: Response) {
    assertAuthenticated(req)
    await this.service.deactivate(req.user.id);
    return res.status(204).send();
  }
}