import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.ts';
import productRoutes from './routes/products.ts';
import cartRoutes from './routes/cart.ts';
import orderRoutes from './routes/orders.ts';
import userRoutes from './routes/user.ts';
import adminRoutes from './routes/admin.ts';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:8081', 'exp://10.123.47.98:8081', 'http://10.123.47.98:8081', 'exp://192.168.160.1:8081', 'http://192.168.160.1:8081', '*'], // Allow Next.js dev server and Expo
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

// Connect to MongoDB and start server
async function startServer() {
  try {
    await mongoose.connect("mongodb+srv://pavankarthik107:Kar123@cluster0.atnjd.mongodb.net/basket?appName=Cluster0" as string);
    console.log('MongoDB connected');

    // Routes
    app.use('/api/auth', authRoutes);
    app.use('/api/products', productRoutes);
    app.use('/api/cart', cartRoutes);
    app.use('/api/orders', orderRoutes);
    app.use('/api/user', userRoutes);
    app.use('/api/admin', adminRoutes);

    // Basic route
    app.get('/', (req, res) => {
      res.json({ message: 'SmallBasket API Server' });
    });

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
