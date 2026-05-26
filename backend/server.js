import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes, { seedProducts } from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';


dotenv.config();

const app = express();


app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);


app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Goldilocks Cocktails D2C API is running...',
    databaseMode: global.isMockDB ? 'JSON-file fallback' : 'MongoDB connected'
  });
});


const PORT = process.env.PORT || 5000;


const startServer = async () => {
  await connectDB();
  await seedProducts();
  
  app.listen(PORT, () => {
    console.log(`======================================================`);
    console.log(`🚀  Goldilocks server active on: http://localhost:${PORT}`);
    console.log(`🔧  Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📂  Database Type: ${global.isMockDB ? 'Local JSON database' : 'Real MongoDB'}`);
    console.log(`======================================================`);
  });
};

startServer();
export default app;
