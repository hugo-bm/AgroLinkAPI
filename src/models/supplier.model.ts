import { Schema, model } from 'mongoose';

/**
 * Represents an agricultural supplier.
 */
const SupplierSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    cnpj: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },

    description: { type: String, required: true },

    contact: {
      phone: { type: String },
      whatsapp: { type: String },
      email: { type: String },
      instagram: { type: String },
      website: { type: String }
    },

    address: {
      street: { type: String, required: true },
      number: { type: String },
      noNumber: { type: Boolean, default: false },
      shortDescription: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true }
    },

    active: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

/**
 * Text index to support supplier search.
 */
SupplierSchema.index({
  name: 'text',
  description: 'text',
  'address.city': 'text'
});

export const SupplierModel = model('Supplier', SupplierSchema);