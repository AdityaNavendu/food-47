import express from 'express';
import { addtocart, getcart, removecart } from '../controllers/cartControllers.js';   
import { verifyToken } from '../middleware/auth.js';

const cartRouter = express.Router();    


cartRouter.post('/addtocart',verifyToken,addtocart);    
cartRouter.get('/getcart', verifyToken,getcart);    
cartRouter.delete('/removecart', verifyToken,removecart);    
export default cartRouter;