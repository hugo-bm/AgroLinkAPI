import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { loginSchema, refreshTokenSchema } from '../schemas/auth.schema';

export class AuthController {
  static async login(req: Request, res: Response) {
    const { cnpj, password } = loginSchema.parse(req.body);

    const tokens = await AuthService.login(cnpj, password);

    return res.status(200).json(tokens);
  }

  static async refresh(req: Request, res: Response) {
    const { refreshToken } = refreshTokenSchema.parse(req.body);

    const token = await AuthService.refresh(refreshToken);

    return res.status(200).json(token);
  }
}