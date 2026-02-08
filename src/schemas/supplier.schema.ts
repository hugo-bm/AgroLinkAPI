import { z } from 'zod';

/**
 * Password must contain up to 8 alphanumeric characters.
 */
const passwordSchema = z
  .string()
  .min(6)
  .max(8)
  .regex(/^[a-zA-Z0-9]+$/, 'Password must be alphanumeric');

/**
 * CNPJ basic format validation.
 */
const cnpjSchema = z
  .string()
  .regex(/^\d{14}$/, 'CNPJ must contain 14 numeric characters');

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