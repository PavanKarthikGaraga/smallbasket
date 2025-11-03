import mongoose, { Document, Schema } from 'mongoose';

export interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  name: string;
  brand: string;
  unit: string;
  quantity: number;
  price: number;
  image: string;
}

export interface ITimelineEntry {
  status: string;
  timestamp: Date;
  description: string;
}

export interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  items: IOrderItem[];
  total: number;
  status: 'CONFIRMED' | 'PICKING' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';
  otp?: string;
  address: {
    name: string;
    phone: string;
    street: string;
    city: string;
    state: string;
    pincode: string;
    latitude?: number;
    longitude?: number;
  };
  timeline: ITimelineEntry[];
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
  productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  name: { type: String, required: true },
  brand: { type: String, required: true },
  unit: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
});

const TimelineEntrySchema = new Schema<ITimelineEntry>({
  status: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  description: { type: String, required: true },
});

const OrderSchema = new Schema<IOrder>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  items: [OrderItemSchema],
  total: { type: Number, required: true },
  status: {
    type: String,
    enum: ['CONFIRMED', 'PICKING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'],
    default: 'CONFIRMED'
  },
  otp: { type: String },
  address: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    latitude: { type: Number },
    longitude: { type: Number },
  },
  timeline: [TimelineEntrySchema],
}, {
  timestamps: true,
});

// Generate OTP when status changes to OUT_FOR_DELIVERY
OrderSchema.pre('save', function(next) {
  if (this.isModified('status') && this.status === 'OUT_FOR_DELIVERY' && !this.otp) {
    this.otp = Math.floor(100000 + Math.random() * 900000).toString();
    this.timeline.push({
      status: 'OUT_FOR_DELIVERY',
      timestamp: new Date(),
      description: 'Order is out for delivery',
    });
  } else if (this.isModified('status')) {
    const statusDescriptions: Record<string, string> = {
      'CONFIRMED': 'Order confirmed',
      'PICKING': 'Order is being picked',
      'DELIVERED': 'Order delivered successfully',
      'CANCELLED': 'Order cancelled',
    };
    this.timeline.push({
      status: this.status,
      timestamp: new Date(),
      description: statusDescriptions[this.status] || `Status changed to ${this.status}`,
    });
  }
  next();
});

export default mongoose.model<IOrder>('Order', OrderSchema);
