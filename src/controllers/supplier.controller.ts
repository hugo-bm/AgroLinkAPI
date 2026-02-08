import { Request, Response } from 'express';
import { SupplierService } from '../services/supplier.service';
import { assertAuthenticated } from '../shared/helpers/assertAuthenticated.helper';

export class SupplierController {
  constructor(
    private readonly service = new SupplierService()
  ) {}

  async create(req: Request, res: Response) {
    const supplier = await this.service.create(req.body);
    return res.status(201).json(supplier);
  }

  async getById(req: Request, res: Response) {
    const id = Array.isArray(req.params.id)
    ? req.params.id[0]
    : req.params.id;
    const supplier = await this.service.getById(id);
    return res.json(supplier);
  }

  async update(req: Request, res: Response) {
    assertAuthenticated(req)
    const supplier = await this.service.update(
      req.user.id,
      req.body
    );

    return res.json(supplier);
  }

  async delete(req: Request, res: Response) {
    assertAuthenticated(req)
    await this.service.deactivate(req.user.id);
    return res.status(204).send();
  }
}