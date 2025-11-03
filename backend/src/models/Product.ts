import mongoose, { Document, Schema } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  brand: string;
  price: number;
  mrp: number;
  unit: string; // e.g., "1 kg", "500 g", "1 litre"
  image: string;
  category: string;
  stock: number;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  mrp: { type: Number, required: true },
  unit: { type: String, required: true },
  image: { type: String, required: true },
  category: { type: String, required: true },
  stock: { type: Number, required: true, min: 0 },
  description: { type: String },
  isActive: { type: Boolean, default: true },
}, {
  timestamps: true,
});

// Index for search
ProductSchema.index({ name: 'text', brand: 'text', category: 'text' });

export default mongoose.model<IProduct>('Product', ProductSchema);
