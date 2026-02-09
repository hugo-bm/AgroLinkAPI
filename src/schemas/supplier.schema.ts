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
  name: z.string().min(3, 'Name must have at least 3 characters'),
  cnpj: z.string()
  .refine(isValidCnpj, {
    message: 'CNPJ is invalid. Please provide a valid Brazilian CNPJ'
  }),
  password: passwordSchema,
  description: z.string().min(10, 'Description must be at least 10 characters'),

  contact: z.object({
    phone: z.string().optional(),
    whatsapp: z
    .string()
    .regex(
      whatsappRegex,
      'WhatsApp must be a valid Brazilian mobile number (DDD + 9 digits)'
    )
    .optional(),
    email: z.email('Invalid email format').optional(),
    instagram: z
    .string()
    .regex(
      instagramRegex,
      'Instagram must start with @ and contain only letters, numbers, dots or underscores'
    )
    .optional(),
    website: z.url('Website must be a valid URL').optional()
  }),

  address: z.object({
    street: z.string(),
    number: z.string().optional(),
    noNumber: z.boolean().optional(),
    shortDescription: z.string(),
    city: z.string(),
    state: z.string().length(2, 'State must have exactly 2 characters')
  })
});

export const updateSupplierSchema = z.object({
  description: z.string().min(10, 'Description must be at least 10 characters').optional(),

  contact: z.object({
    phone: z.string().optional(),
    whatsapp: z
    .string()
    .regex(
      whatsappRegex,
      'WhatsApp must be a valid Brazilian mobile number (DDD + 9 digits)'
    )
    .optional(),
    email: z.email('Invalid email format').optional(),
    instagram: z
    .string()
    .regex(
      instagramRegex,
      'Instagram must start with @ and contain only letters, numbers, dots or underscores'
    )
    .optional(),
    website: z.url('Website must be a valid URL').optional()
  }).optional(),

  address: z
    .object({
      street: z.string().optional(),
      number: z.string().optional(),
      noNumber: z.boolean().optional(),
      shortDescription: z.string().optional(),
      city: z.string().optional(),
      state: z.string().length(2, 'State must have exactly 2 characters').optional()
    })
    .optional()
});