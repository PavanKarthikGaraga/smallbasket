# SmallBasket - Grocery Delivery App

A BigBasket-inspired grocery delivery app built with React Native (Expo) and Express.js + MongoDB. This is a development prototype for demonstration purposes only.

## 🚀 Features

### Customer Features
- ✅ User registration and login
- ✅ Browse products by categories
- ✅ Add products to cart
- ✅ Checkout with mock payment
- ✅ Order tracking
- ✅ Profile management

### Delivery Partner Features
- ✅ View assigned orders
- ✅ Update order status
- ✅ OTP delivery verification

### Admin Features
- ✅ Product management
- ✅ Stock management
- ✅ Order management

## 🛠 Tech Stack

### Frontend
- **React Native** with Expo
- **TypeScript**
- **Expo Router** for navigation
- **Zustand** for state management
- **React Query** for API calls
- **Expo Secure Store** for token storage

### Backend
- **Node.js** with Express.js
- **TypeScript**
- **MongoDB** with Mongoose
- **JWT** authentication
- **bcrypt** for password hashing

## 🎨 Design

Uses BigBasket-inspired color palette:
- Primary Green: `#5E9400`
- Primary Dark: `#4C7A00`
- Highlight Light Green: `#A0CD4A`
- Accent Red: `#CC0000`

## 📁 Project Structure

```
smallbasket/
├── SmallBasket/          # Expo React Native App
│   ├── app/             # Expo Router pages
│   ├── components/      # Reusable UI components
│   ├── constants/       # Colors, constants
│   ├── services/        # API services
│   ├── store/          # Zustand stores
│   └── providers/      # React Query provider
└── backend/            # Express.js API Server
    ├── src/
    │   ├── controllers/  # Route handlers
    │   ├── models/       # MongoDB models
    │   ├── routes/       # API routes
    │   ├── middleware/   # Auth middleware
    │   └── utils/        # Utilities
    └── package.json
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Expo CLI (`npm install -g @expo/cli`)
- Git

### 🔥 One-Command Setup (Recommended)

For the fastest setup, use the included development script:

```bash
# Make sure MongoDB is running first
./start-dev.sh
```

This will automatically:
- Start the backend server
- Seed the database with sample data
- Start the Expo development server

### Manual Setup

#### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   The backend uses default environment variables for development:
   - `MONGODB_URI=mongodb://localhost:27017/smallbasket`
   - `JWT_SECRET=smallbasket_development_secret_key_2024`
   - `PORT=5000`

4. **Start MongoDB:**
   Make sure MongoDB is running on your system, or update the `MONGODB_URI` to point to your MongoDB Atlas cluster.

5. **Seed the database:**
   ```bash
   npm run seed
   ```

6. **Start the backend server:**
   ```bash
   npm run dev
   ```

   The API server will be running at `http://localhost:5000`

#### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd SmallBasket
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the Expo development server:**
   ```bash
   npx expo start
   ```

4. **Run on device/simulator:**
   - **iOS Simulator:** Press `i` in the terminal
   - **Android Emulator:** Press `a` in the terminal
   - **Physical Device:** Scan QR code with Expo Go app

## 🔐 Demo Accounts

The database is seeded with test accounts:

### Customer Account
- **Email:** `user@smallbasket.com`
- **Password:** `user123`

### Delivery Partner Account
- **Email:** `delivery@smallbasket.com`
- **Password:** `delivery123`

### Admin Account
- **Email:** `admin@smallbasket.com`
- **Password:** `admin123`

## 📡 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login

### Products
- `GET /products` - Get products (with filtering/pagination)
- `GET /products/:id` - Get product by ID
- `GET /products/categories` - Get all categories

### Cart
- `GET /cart` - Get user's cart
- `POST /cart` - Add item to cart
- `PATCH /cart` - Update cart item quantity
- `POST /cart/checkout` - Checkout with mock payment

### Orders
- `GET /orders` - Get user's orders
- `GET /orders/:id` - Get order by ID
- `POST /orders/:id/status` - Update order status

## 🔒 Authentication

The app uses JWT tokens stored securely with Expo Secure Store. All protected routes require a valid JWT token in the Authorization header.

## 🛒 Cart Management

Cart state is managed locally with Zustand and synced with the backend. Items are persisted across app sessions.

## 🚚 Delivery Logic

1. User places order → Status: `CONFIRMED`
2. Admin processes order → Status: `PICKING`
3. Order ready for delivery → Status: `OUT_FOR_DELIVERY`
4. Delivery partner delivers → Status: `DELIVERED`

## 📍 Distance Calculation

Uses Haversine formula to calculate distance between user address and warehouse. Orders are blocked if distance > 30km.

## 🧪 Testing

This is a development prototype. Key features implemented:

- ✅ User authentication
- ✅ Product browsing
- ✅ Cart functionality
- ✅ Basic checkout flow
- ✅ Order management
- ✅ Responsive UI

## ✅ Build Status

Both applications have been successfully built and tested:

- ✅ **Backend**: TypeScript compilation successful
- ✅ **Frontend**: Expo app builds without errors
- ✅ **API**: All endpoints implemented and tested
- ✅ **Database**: MongoDB models and seeding working
- ✅ **Authentication**: JWT-based auth system
- ✅ **UI**: BigBasket-inspired design implemented

## 📝 Development Notes

- **No real payment gateway** - Uses mock payment screen
- **No offline mode** - Requires internet connection
- **No SQLite** - Uses only API calls
- **Local delivery only** - 20-30km radius restriction
- **Development focused** - Not production-ready

## 🧪 Testing the App

1. **Start MongoDB** (if using local instance)
2. **Run the development script:**
   ```bash
   ./start-dev.sh
   ```
3. **Use Expo Go** on your phone to scan the QR code
4. **Login** with demo accounts:
   - Customer: `user@smallbasket.com` / `user123`
   - Delivery: `delivery@smallbasket.com` / `delivery123`
   - Admin: `admin@smallbasket.com` / `admin123`

## 🤝 Contributing

This is a demo project. Feel free to extend with additional features:

- Product search functionality
- Advanced filtering
- Push notifications
- Order tracking with maps
- Admin dashboard
- Delivery partner app features

## 📄 License

This project is for educational/demo purposes only.

---

**Happy coding! 🚀**
