import { getModel } from '../config/db.js';

const productSchemaDefinition = {
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, default: 0 },
  category: { type: String, required: true }, 
  ingredients: { type: [String], default: [] },
  nutrition: {
    abv: { type: String, required: true },
    calories: { type: Number, required: true },
    sugar: { type: String, required: true }
  },
  imageUrl: { type: String, required: true }
};

const Product = getModel('Product', productSchemaDefinition);

export default Product;
