import { z } from 'zod';
import { isValidCnpj } from '../shared/utils/cnpj';

const whatsappRegex = /^(\+55)?\d{2}9\d{8}$/;
const instagramRegex = /^@[a-zA-Z0-9._]{1,30}$/;

/**
 * Password must contain up to 8 alphanumeric characters.
 */
const passwordSchema = z
  .string()
  .min(6, 'Password must be at least 6 characters long')
  .max(8, 'Password must not exceed 8 characters')
  .regex(/^[a-zA-Z0-9]+$/, 'Password must contain only letters and numbers');

export const createSupplierSchema = z.object({
  name: z.string().min(3),
  cnpj: cnpjSchema,
  password: passwordSchema,
  description: z.string().min(10),

  contact: z.object({
    phone: z.string().optional(),
    whatsapp: z.string().optional(),
    email: z.string().email().optional(),
    instagram: z.string().optional(),
    website: z.string().url().optional()
  }),

  address: z.object({
    street: z.string(),
    number: z.string().optional(),
    noNumber: z.boolean().optional(),
    shortDescription: z.string(),
    city: z.string(),
    state: z.string().length(2)
  })
});

export const updateSupplierSchema = z.object({
  description: z.string().min(10).optional(),

  contact: z
    .object({
      phone: z.string().optional(),
      whatsapp: z.string().optional(),
      email: z.string().email().optional(),
      instagram: z.string().optional(),
      website: z.string().url().optional()
    })
    .optional(),

  address: z
    .object({
      street: z.string().optional(),
      number: z.string().optional(),
      noNumber: z.boolean().optional(),
      shortDescription: z.string().optional(),
      city: z.string().optional(),
      state: z.string().length(2).optional()
    })
    .optional()
});