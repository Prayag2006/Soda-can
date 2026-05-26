import express from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();




router.post('/', protect, async (req, res) => {
  const { items, totalPrice, shippingAddress } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: 'No items in order payload' });
  }

  try {
    
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Flavor "${item.name}" not found in catalog` });
      }
      
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient inventory stock for "${item.name}". Only ${product.stock} left.` });
      }
    }

    
    for (const item of items) {
      const product = await Product.findById(item.productId);
      const newStock = product.stock - item.quantity;
      await Product.findByIdAndUpdate(item.productId, { $set: { stock: newStock } });
    }

    
    const order = await Order.create({
      user: req.user._id,
      userName: req.user.name,
      items,
      totalPrice,
      shippingAddress,
      status: 'Pending'
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating order', error: error.message });
  }
});




router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving your orders', error: error.message });
  }
});




router.get('/', protect, admin, async (req, res) => {
  try {
    const orders = await Order.find({});
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving order management list', error: error.message });
  }
});




router.put('/:id/status', protect, admin, async (req, res) => {
  const { status } = req.body; 

  if (!['Pending', 'Shipped', 'Delivered'].includes(status)) {
    return res.status(400).json({ message: 'Invalid order status transition' });
  }

  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      const updated = await Order.findByIdAndUpdate(
        req.params.id,
        { $set: { status } },
        { new: true }
      );
      res.json(updated);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error updating order state', error: error.message });
  }
});

export default router;
