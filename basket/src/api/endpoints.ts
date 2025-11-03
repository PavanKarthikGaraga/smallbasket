// API Endpoints
export const endpoints = {
  // Auth
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    logout: '/auth/logout',
    refresh: '/auth/refresh',
  },

  // Products
  products: {
    list: '/products',
    categories: '/products/categories',
    search: '/products/search',
    details: (id: string) => `/products/${id}`,
  },

  // Cart
  cart: {
    get: '/cart',
    add: '/cart/add',
    update: '/cart/update',
    remove: '/cart/remove',
    clear: '/cart/clear',
  },

  // Orders
  orders: {
    list: '/orders',
    create: '/orders',
    details: (id: string) => `/orders/${id}`,
    cancel: (id: string) => `/orders/${id}/cancel`,
  },

  // User
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    addresses: '/user/addresses',
    addAddress: '/user/addresses',
    updateAddress: (id: string) => `/user/addresses/${id}`,
    deleteAddress: (id: string) => `/user/addresses/${id}`,
  },
} as const;
