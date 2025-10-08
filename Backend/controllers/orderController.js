import ordermodel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const placeOrder = async (req, res) => {
      

 const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
  


  const stripe = new Stripe(process.env.STRIPE_KEY);
  const { tokenId, amount, userId, products, address, paymentMethod } =
    req.body;
  try {
    const charge = await stripe.charges.create({
      source: tokenId,
      amount: amount * 100,
      currency: "usd",
    });

      const line_items = products.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: {
            name: item.name,
          },
          unit_amount: item.price * 100 * 80,
        },
        quantity: item.quantity,
      }));
  
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: line_items,
      mode: "payment",
      success_url: `${frontendUrl}/verify?success=true&orderId=${order._id}`,
      cancel_url: `${frontendUrl}/verify?canceled=true&orderId=${order._id}`,
    });
    
  const order = new ordermodel({
    userId,
    products,
    amount,
    address,
    paymentMethod,
    paymentStatus: "pending",
    status: "pending"
  });
    await order.save();

    const user = await userModel.findById(userId);
    user.orders.push(order._id);
    await user.save();  

    res.status(200).json({ message: "Order placed successfully", order });
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const verifyOrder = async (req, res) => { 
  const { orderId } = req.query;
  try {
    const myorder = await ordermodel.findById(orderId); 
    if (!myorder) {
      return res.status(404).json({ message: "Order not found" });
    } else {
      myorder.isPaid = true; 
      await myorder.save();
      res.status(200).json({ message: "Order verified successfully", order: myorder });
    }
  } catch (error) {
    console.error("Error verifying order:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

const userOrder = async (req, res) => {
  const { userId } = req.params;  
  try {
    const orders = await ordermodel.find({ userId }).populate("products.productId");
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ message: "Internal server error" });
  
  }
}
const listOrders = async (req, res) => {  
  try {
    const orders = await ordermodel.find().populate("products.productId").populate("userId", "name email");
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ message: "Internal server error" });
  
  }
}


const updateOrderStatus = async (req, res) => {
  try{
                await ordermodel.findByIdAndUpdate(req.body.orderId, {status: req.body.status});
                res.status(200).json({message: 'Order status updated successfully'});
  } catch(error){
                console.error("Error updating order status:", error);
                res.status(500).json({ message: "Internal server error" });
  }
}

export { placeOrder, verifyOrder, userOrder, listOrders, updateOrderStatus };
