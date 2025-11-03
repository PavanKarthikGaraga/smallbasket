import { Request, Response } from 'express';
import User from '../models/User.ts';
import Product from '../models/Product.ts';
import Order from '../models/Order.ts';
import { AuthenticatedRequest } from '../middleware/auth.ts';
import { ApiResponse } from '../types/index.ts';

export const getCart = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const user = await User.findById(req.user!.id).populate('cart.productId');
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user.cart,
    });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const addToCart = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || !quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and valid quantity required',
      });
    }

    // Check if product exists and is in stock
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock',
      });
    }

    const user = await User.findById(req.user!.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    // Check if item already in cart
    const existingItemIndex = user.cart.findIndex(
      item => item.productId.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      user.cart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      user.cart.push({
        productId,
        quantity,
        price: product.price,
      });
    }

    await user.save();

    res.json({
      success: true,
      data: user.cart,
      message: 'Item added to cart',
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const updateCartItem = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { productId, quantity } = req.body;

    if (!productId || quantity < 0) {
      return res.status(400).json({
        success: false,
        error: 'Product ID and valid quantity required',
      });
    }

    const user = await User.findById(req.user!.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    const itemIndex = user.cart.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Item not in cart',
      });
    }

    if (quantity === 0) {
      // Remove item
      user.cart.splice(itemIndex, 1);
    } else {
      // Check stock
      const product = await Product.findById(productId);
      if (!product || product.stock < quantity) {
        return res.status(400).json({
          success: false,
          error: 'Insufficient stock',
        });
      }

      user.cart[itemIndex].quantity = quantity;
    }

    await user.save();

    res.json({
      success: true,
      data: user.cart,
      message: 'Cart updated',
    });
  } catch (error) {
    console.error('Update cart item error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const checkout = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { addressId } = req.body;

    const user = await User.findById(req.user!.id).populate('cart.productId');
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found',
      });
    }

    if (!user.cart || user.cart.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Cart is empty',
      });
    }

    // Find selected address
    const address = user.addresses.find(addr => addr._id?.toString() === addressId);
    if (!address) {
      return res.status(400).json({
        success: false,
        error: 'Invalid address',
      });
    }

    // Calculate distance (mock - in real app use actual coordinates)
    const distance = Math.random() * 50; // Mock distance in km
    if (distance > 30) {
      return res.status(400).json({
        success: false,
        error: 'Delivery not available in your area',
      });
    }

    // Check stock and calculate total
    let total = 0;
    const orderItems = [];

    for (const cartItem of user.cart) {
      const product = cartItem.productId as any;
      if (!product || product.stock < cartItem.quantity) {
        return res.status(400).json({
          success: false,
          error: `Insufficient stock for ${product?.name || 'product'}`,
        });
      }

      orderItems.push({
        productId: cartItem.productId,
        name: product.name,
        brand: product.brand,
        unit: product.unit,
        quantity: cartItem.quantity,
        price: cartItem.price,
        image: product.image,
      });

      total += cartItem.price * cartItem.quantity;

      // Reduce stock
      product.stock -= cartItem.quantity;
      await product.save();
    }

    // Create order
    const order = new Order({
      userId: user._id,
      items: orderItems,
      total,
      status: 'CONFIRMED',
      address,
      timeline: [{
        status: 'CONFIRMED',
        timestamp: new Date(),
        description: 'Order placed successfully',
      }],
    });

    await order.save();

    // Clear cart
    user.cart = [];
    await user.save();

    res.json({
      success: true,
      data: {
        order,
        message: 'Order placed successfully. This is a development project - payment is mocked.',
      },
    });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};
