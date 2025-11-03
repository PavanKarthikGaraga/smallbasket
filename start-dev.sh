#!/bin/bash

# SmallBasket Development Startup Script

echo "🚀 Starting SmallBasket Development Environment"
echo "=============================================="

# Check if MongoDB is running
if ! pgrep mongod > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first:"
    echo "   brew services start mongodb/brew/mongodb-community (macOS)"
    echo "   sudo systemctl start mongod (Linux)"
    echo "   net start MongoDB (Windows)"
    exit 1
fi

# Set environment variables for backend
export MONGODB_URI="mongodb://localhost:27017/smallbasket"
export JWT_SECRET="smallbasket_development_secret_key_2024"
export PORT=5000
export NODE_ENV=development

echo "📦 Starting Backend Server..."
cd backend
npm run seed &
npm run dev &
BACKEND_PID=$!

echo "📱 Starting Frontend Server..."
cd ../SmallBasket
npx expo start &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers started successfully!"
echo ""
echo "🌐 Frontend: http://localhost:8081 (Expo DevTools)"
echo "🔧 Backend:  http://localhost:5000"
echo ""
echo "📱 Use Expo Go app to scan QR code for mobile testing"
echo ""
echo "🧪 Demo Accounts:"
echo "   Customer: user@smallbasket.com / user123"
echo "   Delivery: delivery@smallbasket.com / delivery123"
echo "   Admin:    admin@smallbasket.com / admin123"
echo ""
echo "🛑 Press Ctrl+C to stop all servers"

# Wait for user interrupt
trap "echo '🛑 Stopping servers...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait
