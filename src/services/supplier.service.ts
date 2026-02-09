import bcrypt from "bcrypt";
import { SupplierModel } from "../models/supplier.model";
import { AppError } from "../shared/errors/AppError";
import { env } from "../config/env";

export class SupplierService {
  async create(data: any) {
    const supplierExists = await SupplierModel.findOne({
      cnpj: data.cnpj,
    });

    if (supplierExists) {
      throw new AppError("Supplier already exists", 409);
    }

    const passwordHash = await bcrypt.hash(data.password, env.bcryptSaltRounds);

    return SupplierModel.create({
      ...data,
      passwordHash,
    });
  }

  async getById(id: string) {
    const supplier = await SupplierModel.findOne({
      _id: id,
      active: true,
    });

    if (!supplier) {
      throw new AppError("Supplier not found", 404);
    }

    return supplier;
  }

  async search(term: string, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    return SupplierModel.find(
      {
        $text: { $search: term },
        active: true,
      },
      {
        score: { $meta: "textScore" },
      }
    )
      .sort({ score: { $meta: "textScore" } })
      .skip(skip)
      .limit(limit);
  }

  async update(id: string, data: any) {
    return SupplierModel.findByIdAndUpdate(id, data, { new: true });
  }

  async deactivate(id: string) {
    await SupplierModel.findByIdAndUpdate(id, { active: false });
  }
}
