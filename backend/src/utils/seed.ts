import mongoose from 'mongoose';
import Product from '../models/Product.ts';
import User from '../models/User.ts';

const sampleProducts = [
  // Millets (Organic Millets & Grains)
  {
    name: 'Organic Foxtail Millet/Thinai Rice - Unpolished',
    brand: 'bb Royal',
    price: 115,
    mrp: 239,
    unit: '1 kg',
    sizes: [
      { size: '500 g', price: 59, mrp: 121 },
      { size: '1 kg', price: 115, mrp: 239 },
      { size: '2 kg', price: 225, mrp: 469 }
    ],
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
    category: 'millets',
    stock: 50,
    description: 'Organic foxtail millet, rich in fiber and nutrients. Perfect for healthy meals.',
    rating: 4,
    reviews: 188,
    deliveryTime: '6 mins',
    discount: 52,
  },
  {
    name: 'Organic Little Millet/Samai Rice - Unpolished',
    brand: 'bb Royal',
    price: 74,
    mrp: 136,
    unit: '500 g',
    sizes: [
      { size: '500 g', price: 74, mrp: 136 },
      { size: '1 kg', price: 145, mrp: 269 }
    ],
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
    category: 'millets',
    stock: 100,
    description: 'Organic little millet, great source of protein and minerals.',
    rating: 4,
    reviews: 95,
    deliveryTime: '6 mins',
    discount: 46,
  },

  // Vegetables
  {
    name: 'Fresh Spinach',
    brand: 'Farm Fresh',
    price: 25,
    mrp: 30,
    unit: '200g',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
    category: 'vegetables',
    stock: 80,
    description: 'Fresh organic spinach leaves.',
  },
  {
    name: 'Red Onions',
    brand: 'Farm Fresh',
    price: 35,
    mrp: 45,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1618512496248-a01febf2e6b5?w=400',
    category: 'vegetables',
    stock: 120,
    description: 'Fresh red onions, perfect for cooking.',
  },
  {
    name: 'Green Capsicum',
    brand: 'Farm Fresh',
    price: 80,
    mrp: 100,
    unit: '500g',
    image: 'https://images.unsplash.com/photo-1561136594-7f68413e612?w=400',
    category: 'vegetables',
    stock: 60,
    description: 'Crisp green capsicum.',
    discount: 10,
  },

  // Fruits
  {
    name: 'Organic Bananas',
    brand: 'Nature\'s Best',
    price: 60,
    mrp: 75,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1571771019784-3ff35f4f4277?w=400',
    category: 'fruits',
    stock: 100,
    description: 'Sweet and nutritious organic bananas.',
    discount: 10,
  },
  {
    name: 'Fresh Oranges',
    brand: 'Farm Fresh',
    price: 90,
    mrp: 110,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=400',
    category: 'fruits',
    stock: 80,
    description: 'Juicy navel oranges.',
  },
  {
    name: 'Green Apples',
    brand: 'Farm Fresh',
    price: 120,
    mrp: 150,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
    category: 'fruits',
    stock: 70,
    description: 'Crisp green apples.',
    discount: 15,
  },
  {
    name: 'Sweet Mangoes',
    brand: 'Tropical Fruits',
    price: 150,
    mrp: 180,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400',
    category: 'fruits',
    stock: 40,
    description: 'Sweet Alphonso mangoes.',
  },
  {
    name: 'Fresh Grapes',
    brand: 'Vineyard Fresh',
    price: 100,
    mrp: 120,
    unit: '500g',
    image: 'https://images.unsplash.com/photo-1537640538966-79f36943f303?w=400',
    category: 'fruits',
    stock: 90,
    description: 'Seedless green grapes.',
    discount: 8,
  },

  // Dairy
  {
    name: 'Fresh Milk',
    brand: 'Amul',
    price: 25,
    mrp: 28,
    unit: '500ml',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
    category: 'dairy',
    stock: 200,
    description: 'Fresh full cream milk.',
  },
  {
    name: 'Greek Yogurt',
    brand: 'Danone',
    price: 45,
    mrp: 55,
    unit: '200g',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
    category: 'dairy',
    stock: 80,
    description: 'Thick and creamy Greek yogurt.',
  },
  {
    name: 'Cheddar Cheese',
    brand: 'Amul',
    price: 180,
    mrp: 220,
    unit: '200g',
    image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400',
    category: 'dairy',
    stock: 50,
    description: 'Sharp cheddar cheese.',
    discount: 12,
  },
  {
    name: 'Butter',
    brand: 'Amul',
    price: 85,
    mrp: 95,
    unit: '100g',
    image: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400',
    category: 'dairy',
    stock: 90,
    description: 'Pure butter for cooking.',
  },

  // Flours
  {
    name: 'Organic - Whole Wheat Atta/Godhuma Pindi',
    brand: 'bb Royal',
    price: 259,
    mrp: 469,
    unit: '5 kg',
    sizes: [
      { size: '1 kg', price: 58, mrp: 98 },
      { size: '2 kg', price: 115, mrp: 189 },
      { size: '5 kg', price: 259, mrp: 469 }
    ],
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    category: 'flours',
    stock: 45,
    description: 'Superior ingredients for exquisite taste.',
    rating: 4.3,
    reviews: 234,
    deliveryTime: '10 mins',
    discount: 45,
  },
  {
    name: 'Whole Wheat Flour',
    brand: 'Aashirvaad',
    price: 65,
    mrp: 75,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
    category: 'flours',
    stock: 100,
    description: 'Finely milled whole wheat flour.',
  },

  // Dals
  {
    name: 'Organic - Toor Dal/Kandi Pappu',
    brand: 'bb Royal',
    price: 325.52,
    mrp: 589,
    unit: '2 kg',
    sizes: [
      { size: '500 g', price: 89, mrp: 156 },
      { size: '1 kg', price: 175, mrp: 298 },
      { size: '2 kg', price: 325.52, mrp: 589 }
    ],
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400',
    category: 'dals',
    stock: 60,
    description: 'Organic toor dal, rich flavour & extra fibre in every bite.',
    rating: 4.2,
    reviews: 89,
    deliveryTime: '10 mins',
    discount: 45,
  },

  // Groceries (Staples)
  {
    name: 'Basmati Rice',
    brand: 'India Gate',
    price: 120,
    mrp: 140,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
    category: 'groceries',
    stock: 60,
    description: 'Premium long grain basmati rice.',
  },
  {
    name: 'Olive Oil',
    brand: 'Borges',
    price: 350,
    mrp: 420,
    unit: '500ml',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
    category: 'groceries',
    stock: 40,
    description: 'Extra virgin olive oil.',
    discount: 20,
  },

  // Beverages
  {
    name: 'Green Tea',
    brand: 'Lipton',
    price: 120,
    mrp: 150,
    unit: '100 bags',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400',
    category: 'beverages',
    stock: 60,
    description: 'Premium green tea bags.',
  },
  {
    name: 'Orange Juice',
    brand: 'Tropicana',
    price: 85,
    mrp: 105,
    unit: '1L',
    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
    category: 'beverages',
    stock: 35,
    description: 'Fresh orange juice.',
    discount: 15,
  },
  {
    name: 'Mineral Water',
    brand: 'Bisleri',
    price: 20,
    mrp: 25,
    unit: '1L',
    image: 'https://images.unsplash.com/photo-1559839914-17aae19cec71?w=400',
    category: 'beverages',
    stock: 150,
    description: 'Pure mineral water.',
  },

  // Snacks
  {
    name: 'Almonds',
    brand: 'Happilo',
    price: 280,
    mrp: 350,
    unit: '200g',
    image: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
    category: 'snacks',
    stock: 45,
    description: 'Premium quality almonds.',
    discount: 18,
  },
  {
    name: 'Dark Chocolate',
    brand: 'Cadbury',
    price: 95,
    mrp: 115,
    unit: '100g',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400',
    category: 'snacks',
    stock: 90,
    description: 'Rich dark chocolate.',
  },
  {
    name: 'Mixed Nuts',
    brand: 'True Elements',
    price: 220,
    mrp: 275,
    unit: '250g',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    category: 'snacks',
    stock: 55,
    description: 'Healthy mixed nuts.',
    discount: 10,
  },

  // Meat
  {
    name: 'Chicken Breast',
    brand: 'Farm Fresh',
    price: 180,
    mrp: 210,
    unit: '500g',
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
    category: 'meat',
    stock: 30,
    description: 'Fresh chicken breast.',
  },
  {
    name: 'Fresh Fish',
    brand: 'Sea Fresh',
    price: 250,
    mrp: 290,
    unit: '500g',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400',
    category: 'meat',
    stock: 25,
    description: 'Fresh sea fish.',
    discount: 12,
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
        latitude: 19.076,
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
  const runSeeder = async () => {
    try {
      await mongoose.connect("mongodb+srv://pavankarthik107:Kar123@cluster0.atnjd.mongodb.net/basket?appName=Cluster0" as string);
      await seedDatabase();
      await mongoose.disconnect();
      process.exit(0);
    } catch (err: any) {
      console.error(err);
      process.exit(1);
    }
  };

  runSeeder();
} 
