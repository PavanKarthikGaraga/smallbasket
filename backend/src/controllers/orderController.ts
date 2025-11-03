import { Request, Response } from 'express';
import Order from '../models/Order.ts';
import User from '../models/User.ts';
import { AuthenticatedRequest } from '../middleware/auth.ts';
import { ApiResponse } from '../types/index.ts';

export const getOrders = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { page = '1', limit = '20' } = req.query;
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    let query: any = {};

    // Filter based on user role
    if (req.user!.role === 'user') {
      query.userId = req.user!.id;
    } else if (req.user!.role === 'delivery') {
      // Delivery partners see orders that are out for delivery
      query.status = { $in: ['OUT_FOR_DELIVERY', 'DELIVERED'] };
    }
    // Admin sees all orders

    const orders = await Order.find(query)
      .populate('userId', 'email addresses')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .select('-__v');

    const total = await Order.countDocuments(query);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const getOrderById = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { id } = req.params;

    let query: any = { _id: id };

    // Filter based on user role
    if (req.user!.role === 'user') {
      query.userId = req.user!.id;
    } else if (req.user!.role === 'delivery') {
      query.status = { $in: ['OUT_FOR_DELIVERY', 'DELIVERED'] };
    }
    // Admin can see any order

    const order = await Order.findOne(query).populate('userId', 'email addresses');

    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found',
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    console.error('Get order by ID error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const updateOrderStatus = async (
  req: AuthenticatedRequest,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { id } = req.params;
    const { status, otp } = req.body;

    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({
        success: false,
        error: 'Order not found',
      });
    }

    // Validate status transitions
    const validStatuses = ['CONFIRMED', 'PICKING', 'OUT_FOR_DELIVERY', 'DELIVERED', 'CANCELLED'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status',
      });
    }

    // Role-based permissions
    if (req.user!.role === 'user') {
      // Users can only cancel their own orders if not yet out for delivery
      if (status !== 'CANCELLED' || order.status === 'OUT_FOR_DELIVERY' || order.status === 'DELIVERED') {
        return res.status(403).json({
          success: false,
          error: 'Cannot modify order status',
        });
      }
      if (order.userId.toString() !== req.user!.id) {
        return res.status(403).json({
          success: false,
          error: 'Access denied',
        });
      }
    } else if (req.user!.role === 'delivery') {
      // Delivery partners can only update status to OUT_FOR_DELIVERY or DELIVERED
      if (!['OUT_FOR_DELIVERY', 'DELIVERED'].includes(status)) {
        return res.status(403).json({
          success: false,
          error: 'Invalid status for delivery partner',
        });
      }

      // For delivery, validate OTP if marking as delivered
      if (status === 'DELIVERED') {
        if (!otp || order.otp !== otp) {
          return res.status(400).json({
            success: false,
            error: 'Invalid OTP',
          });
        }
      }
    } else if (req.user!.role === 'admin') {
      // Admins can update any status
    } else {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions',
      });
    }

    order.status = status as any;
    await order.save();

    res.json({
      success: true,
      data: order,
      message: `Order status updated to ${status}`,
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

// Utility function to calculate distance (Haversine formula)
export const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};
