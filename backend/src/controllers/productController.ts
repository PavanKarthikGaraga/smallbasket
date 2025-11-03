import { Request, Response } from 'express';
import Product from '../models/Product.ts';
import { ApiResponse } from '../types/index.ts';

export const getProducts = async (
  req: Request,
  res: Response<ApiResponse<any>>
) => {
  try {
    const {
      page = '1',
      limit = '20',
      category,
      search,
      sort = 'name'
    } = req.query;

    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const skip = (pageNum - 1) * limitNum;

    // Build query
    const query: any = { isActive: true };
    if (category) query.category = category;
    if (search) {
      query.$text = { $search: search as string };
    }

    // Build sort
    const sortOptions: any = {};
    if (sort === 'price_asc') sortOptions.price = 1;
    else if (sort === 'price_desc') sortOptions.price = -1;
    else if (sort === 'name') sortOptions.name = 1;
    else sortOptions.createdAt = -1;

    const products = await Product.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum)
      .select('-__v');

    const total = await Product.countDocuments(query);

    // Transform products to include 'id' field
    const transformedProducts = products.map(product => ({
      id: product._id,
      ...product.toObject(),
      _id: undefined,
    }));

    res.json({
      success: true,
      data: {
        products: transformedProducts,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          pages: Math.ceil(total / limitNum),
        },
      },
    });
  } catch (error) {
    console.error('Get products error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const getProductById = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    // Transform product to include 'id' field
    const transformedProduct = {
      id: product._id,
      ...product.toObject(),
      _id: undefined,
    };

    res.json({
      success: true,
      data: transformedProduct,
    });
  } catch (error) {
    console.error('Get product by ID error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const getCategories = async (
  req: Request,
  res: Response<ApiResponse<any>>
) => {
  try {
    const categories = await Product.distinct('category', { isActive: true });

    res.json({
      success: true,
      data: categories.sort(),
    });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const createProduct = async (
  req: Request,
  res: Response<ApiResponse<any>>
) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      success: true,
      data: product,
      message: 'Product created successfully',
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};

export const updateProduct = async (
  req: Request<{ id: string }>,
  res: Response<ApiResponse<any>>
) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const product = await Product.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found',
      });
    }

    res.json({
      success: true,
      data: product,
      message: 'Product updated successfully',
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
    });
  }
};
