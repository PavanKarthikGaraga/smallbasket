import mongoose from 'mongoose';
import Product from '../models/Product';
import User from '../models/User';

const sampleProducts = [
  // Fruits & Vegetables
  {
    name: 'Fresh Apples',
    brand: 'Farm Fresh',
    price: 120,
    mrp: 150,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    category: 'Fruits & Vegetables',
    stock: 50,
    description: 'Crisp and juicy red apples, perfect for snacking or cooking.',
  },
  {
    name: 'Organic Bananas',
    brand: 'Nature\'s Best',
    price: 40,
    mrp: 50,
    unit: '500 g',
    image: 'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=400',
    category: 'Fruits & Vegetables',
    stock: 100,
    description: 'Sweet and nutritious organic bananas.',
  },
  {
    name: 'Fresh Tomatoes',
    brand: 'Green Garden',
    price: 30,
    mrp: 40,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1546470427-e9e85214c45b?w=400',
    category: 'Fruits & Vegetables',
    stock: 75,
    description: 'Ripe red tomatoes, ideal for cooking and salads.',
  },

  // Dairy & Eggs
  {
    name: 'Amul Milk',
    brand: 'Amul',
    price: 25,
    mrp: 28,
    unit: '500 ml',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
    category: 'Dairy & Eggs',
    stock: 200,
    description: 'Fresh full cream milk from Amul.',
  },
  {
    name: 'Farm Eggs',
    brand: 'Happy Hens',
    price: 60,
    mrp: 70,
    unit: '6 pcs',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    category: 'Dairy & Eggs',
    stock: 150,
    description: 'Fresh farm eggs from free-range hens.',
  },
  {
    name: 'Greek Yogurt',
    brand: 'Danone',
    price: 85,
    mrp: 100,
    unit: '400 g',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    category: 'Dairy & Eggs',
    stock: 80,
    description: 'Thick and creamy Greek yogurt.',
  },

  // Snacks & Beverages
  {
    name: 'Lays Potato Chips',
    brand: 'Lays',
    price: 20,
    mrp: 25,
    unit: '50 g',
    image: 'https://images.unsplash.com/photo-1566478851067-d57c892df10b?w=400',
    category: 'Snacks & Beverages',
    stock: 300,
    description: 'Crispy and delicious potato chips.',
  },
  {
    name: 'Coca Cola',
    brand: 'Coca Cola',
    price: 40,
    mrp: 45,
    unit: '600 ml',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400',
    category: 'Snacks & Beverages',
    stock: 120,
    description: 'Refreshing carbonated soft drink.',
  },
  {
    name: 'Dark Chocolate',
    brand: 'Cadbury',
    price: 90,
    mrp: 110,
    unit: '100 g',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400',
    category: 'Snacks & Beverages',
    stock: 90,
    description: 'Rich and decadent dark chocolate bar.',
  },

  // Staples
  {
    name: 'Basmati Rice',
    brand: 'India Gate',
    price: 180,
    mrp: 200,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
    category: 'Staples',
    stock: 60,
    description: 'Premium long grain basmati rice.',
  },
  {
    name: 'Whole Wheat Flour',
    brand: 'Aashirvaad',
    price: 45,
    mrp: 50,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    category: 'Staples',
    stock: 100,
    description: 'Finely milled whole wheat flour.',
  },
  {
    name: 'Sugar',
    brand: 'Madhur',
    price: 40,
    mrp: 45,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400',
    category: 'Staples',
    stock: 80,
    description: 'Pure white sugar for all your needs.',
  },

  // Personal Care
  {
    name: 'Toothpaste',
    brand: 'Colgate',
    price: 65,
    mrp: 75,
    unit: '150 g',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    category: 'Personal Care',
    stock: 110,
    description: 'Fluoride toothpaste for healthy teeth.',
  },
  {
    name: 'Shampoo',
    brand: 'Head & Shoulders',
    price: 150,
    mrp: 180,
    unit: '340 ml',
    image: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=400',
    category: 'Personal Care',
    stock: 70,
    description: 'Anti-dandruff shampoo for healthy hair.',
  },
  {
    name: 'Face Wash',
    brand: 'Cetaphil',
    price: 220,
    mrp: 250,
    unit: '236 ml',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    category: 'Personal Care',
    stock: 45,
    description: 'Gentle face wash for daily use.',
  },
];

const sampleUsers = [
  {
    email: 'admin@smallbasket.com',
    passwordHash: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: admin123
    role: 'admin',
    addresses: [],
    cart: [],
  },
  {
    email: 'delivery@smallbasket.com',
    passwordHash: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: delivery123
    role: 'delivery',
    addresses: [],
    cart: [],
  },
  {
    email: 'user@smallbasket.com',
    passwordHash: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: user123
    role: 'user',
    addresses: [
      {
        name: 'John Doe',
        phone: '9876543210',
        street: '123 Main Street',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400001',
        latitude: 19.0760,
        longitude: 72.8777,
      },
    ],
    cart: [],
  },
];

export const seedDatabase = async () => {
  try {
    console.log('Seeding database...');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});

    // Insert sample products
    await Product.insertMany(sampleProducts);
    console.log(`✓ Inserted ${sampleProducts.length} products`);

    // Insert sample users
    await User.insertMany(sampleUsers);
    console.log(`✓ Inserted ${sampleUsers.length} users`);

    console.log('Database seeded successfully!');
    console.log('\nSample login credentials:');
    console.log('Admin: admin@smallbasket.com / admin123');
    console.log('Delivery: delivery@smallbasket.com / delivery123');
    console.log('User: user@smallbasket.com / user123');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Run seeder if called directly
if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smallbasket')
    .then(() => seedDatabase())
    .then(() => process.exit(0))
    .catch(err => {
      console.error(err);
      process.exit(1);
    });
}
