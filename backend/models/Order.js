import { getModel } from '../config/db.js';

const orderSchemaDefinition = {
  user: { type: String, required: true }, 
  userName: { type: String },
  items: [
    {
      productId: { type: String, required: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      quantity: { type: Number, required: true }
    }
  ],
  totalPrice: { type: Number, required: true },
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true }
  },
  status: { type: String, default: 'Pending' }, 
  createdAt: { type: Date, default: Date.now }
};

const Order = getModel('Order', orderSchemaDefinition);

export default Order;
