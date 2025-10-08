import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import cors from 'cors';

import foodRouter from './routes/foodRout.js';
import { connectdb } from './config/db.js';
import userRouter from './routes/userRoute.js';
import cartRouter from './routes/cartRoutes.js';
import orderRouter from './routes/orderRoutes.js';
dotenv.config();

const app = express();
const port =  process.env.PORT ||5000;

// Resolve __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/food', foodRouter);
app.use('/api/user', userRouter);
app.use('/api/cart',cartRouter);
app.use('/api/myorder',orderRouter);

// MongoDB connection
connectdb();

// Start server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});