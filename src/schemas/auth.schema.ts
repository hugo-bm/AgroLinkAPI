import { z } from 'zod';

export const loginSchema = z.object({
  cnpj: z.string().min(14, 'CNPJ must be provided'),
  password: z.string().min(1, 'Password must be provided')
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required')
});