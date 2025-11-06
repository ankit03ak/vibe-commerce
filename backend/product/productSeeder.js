const Product = require('../models/Product');

const products = [
  {
    id: 'prod1',
    name: 'Wireless Headphones',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    description: 'Premium noise-canceling wireless headphones',
    category: 'Electronics',
    stock: 50
  },
  {
    id: 'prod2',
    name: 'Smart Watch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    description: 'Fitness tracking smartwatch with heart rate monitor',
    category: 'Electronics',
    stock: 30
  },
  {
    id: 'prod3',
    name: 'Leather Backpack',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500',
    description: 'Vintage leather backpack for daily use',
    category: 'Fashion',
    stock: 25
  },
  {
    id: 'prod4',
    name: 'Coffee Maker',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    description: 'Automatic drip coffee maker with timer',
    category: 'Home',
    stock: 40
  },
  {
    id: 'prod5',
    name: 'Running Shoes',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    description: 'Comfortable running shoes for athletes',
    category: 'Sports',
    stock: 60
  },
  {
    id: 'prod6',
    name: 'Desk Lamp',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500',
    description: 'LED desk lamp with adjustable brightness',
    category: 'Home',
    stock: 35
  },
  {
    id: 'prod7',
    name: 'Yoga Mat',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    description: 'Non-slip yoga mat for exercise',
    category: 'Sports',
    stock: 70
  },
  {
    id: 'prod8',
    name: 'Bluetooth Speaker',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500',
    description: 'Portable waterproof Bluetooth speaker',
    category: 'Electronics',
    stock: 45
  }
];

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    
    if (count === 0) {
      await Product.insertMany(products);
      console.log('✅ Products seeded successfully');
    } else {
      console.log('ℹ️  Products already exist, skipping seed');
    }
  } catch (error) {
    console.error('❌ Error seeding products:', error.message);
  }
};

module.exports = seedProducts;