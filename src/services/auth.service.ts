import { SupplierModel } from "../models/supplier.model";
import { comparePassword } from "../shared/utils/password";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../shared/utils/jwt";
import { AppError } from "../shared/errors/AppError";

export class AuthService {
  static async login(cnpj: string, password: string) {
    const supplier = await SupplierModel.findOne({cnpj});

    if (!supplier || !supplier.active) {
      throw new AppError("Invalid credentials", 401);
    }

    const passwordMatch = await comparePassword(
      password,
      supplier.passwordHash
    );

    if (!passwordMatch) {
      throw new AppError("Invalid credentials", 401);
    }

    const payload = {
      sub: supplier.id,
      active: supplier.active,
    };

    return {
      accessToken: generateAccessToken(payload),
      refreshToken: generateRefreshToken(payload),
    };
  }

  static async refresh(refreshToken: string) {
    try {
      const payload = verifyRefreshToken(refreshToken);

      return {
        accessToken: generateAccessToken(payload),
      };
    } catch {
      throw new AppError("Invalid refresh token", 401);
    }
  }
}
