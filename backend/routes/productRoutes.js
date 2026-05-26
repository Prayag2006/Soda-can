import express from 'express';
import Product from '../models/Product.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();


export const seedProducts = async () => {
  try {
    
    const adminExists = await User.findOne({ email: 'admin@goldilocks.com' });
    if (!adminExists) {
      console.log('🌱 Database Seeding: Creating default admin account...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      await User.create({
        name: 'Goldilocks Admin',
        email: 'admin@goldilocks.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('🌱 Admin seeded: admin@goldilocks.com / admin123');
    }

    const products = await Product.find({});
    if (products.length === 0) {
      console.log('🌱 Initializing Database: Seeding Goldilocks flavors...');
      
      const seedData = [
        {
          name: 'Coffee-Tini',
          description: 'Coffee, cinnamon, and a vanilla twist. A smarter espresso martini for people who (sort of) have their life together. Packed with electrolytes and functional ingredients so you can skip the morning fog.',
          price: 14.99,
          stock: 120,
          category: 'Coffee-Tini',
          ingredients: ['Sodium & Magnesium', 'Prickly Pear', 'Organic Coffee Extracts', 'Vanilla Bean Essence'],
          nutrition: {
            abv: '5%',
            calories: 84,
            sugar: '2.8g'
          },
          imageUrl: 'coffee_tini'
        },
        {
          name: 'Blackberry Spritz',
          description: 'A smarter spritz. Muted blackberry undertones, fresh herbal finish, and zero regrets. Features organic inulin to nourish your gut and prickly pear for hydration.',
          price: 14.99,
          stock: 85,
          category: 'Blackberry Spritz',
          ingredients: ['Inulin', 'Prickly Pear', 'Real Vodka', 'Blackberry Extract', 'Sparkling Water'],
          nutrition: {
            abv: '5%',
            calories: 84,
            sugar: '2.8g'
          },
          imageUrl: 'blackberry_spritz'
        },
        {
          name: 'Mystery Melon',
          description: 'It\'s giving... suspense. A new flavor is stuck in traffic. Coming soon. Sign up to get notified when we drop the next main character.',
          price: 16.99,
          stock: 0,
          category: 'Coming Soon',
          ingredients: ['Mystery Roots', 'Melon Infusion', 'Organic Hydration Blend'],
          nutrition: {
            abv: '??%',
            calories: 0,
            sugar: '0.0g'
          },
          imageUrl: 'coming_soon'
        }
      ];

      for (const item of seedData) {
        await Product.create(item);
      }
      console.log('🌱 Database Seeding Complete.');
    }
  } catch (error) {
    console.error('❌ Database Seeding Failed:', error.message);
  }
};




router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving products', error: error.message });
  }
});




router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product flavor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving product', error: error.message });
  }
});




router.post('/', protect, admin, async (req, res) => {
  const { name, description, price, stock, category, ingredients, nutrition, imageUrl } = req.body;

  try {
    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
      ingredients: ingredients || [],
      nutrition: nutrition || { abv: '5%', calories: 84, sugar: '2.8g' },
      imageUrl: imageUrl || 'coffee_tini'
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: 'Invalid product creation payload', error: error.message });
  }
});




router.put('/:id', protect, admin, async (req, res) => {
  const { name, description, price, stock, category, ingredients, nutrition, imageUrl } = req.body;

  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      const updated = await Product.findByIdAndUpdate(
        req.params.id,
        {
          $set: {
            name: name !== undefined ? name : product.name,
            description: description !== undefined ? description : product.description,
            price: price !== undefined ? price : product.price,
            stock: stock !== undefined ? stock : product.stock,
            category: category !== undefined ? category : product.category,
            ingredients: ingredients !== undefined ? ingredients : product.ingredients,
            nutrition: nutrition !== undefined ? nutrition : product.nutrition,
            imageUrl: imageUrl !== undefined ? imageUrl : product.imageUrl
          }
        },
        { new: true }
      );
      res.json(updated);
    } else {
      res.status(404).json({ message: 'Product flavor not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Invalid update payload', error: error.message });
  }
});




router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.findByIdAndDelete(req.params.id);
      res.json({ message: 'Product flavor removed successfully' });
    } else {
      res.status(404).json({ message: 'Product flavor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error removing product', error: error.message });
  }
});

export default router;
