import express from 'express';
import { placeOrder, verifyOrder, userOrder } from '../controllers/orderController.js';
import { verifyToken } from '../middleware/auth.js';
import { listOrders } from '../controllers/orderController.js';
import { updateOrderStatus } from '../controllers/orderController.js';
const orderRouter = express.Router();

orderRouter.post('/placeorder', verifyToken, placeOrder);
orderRouter.post('/verify', verifyOrder);
orderRouter.get('/userorders/:userId', verifyToken, userOrder);
orderRouter.get('/allorders', listOrders);
orderRouter.post('/status', updateOrderStatus);

export default orderRouter;