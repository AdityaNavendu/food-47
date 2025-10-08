import userModel from "../models/userModel.js";


const addtocart = async (req, res) => {
    try {
        const { cart } = req.body;  
        const userId = req.user._id;
        const user = await userModel.findById(userId);
        if (user) {
            user.cart = cart;
            await user.save();
            res.status(200).json({ message: "Cart updated successfully", cart: user.cart });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error("Error updating cart:", error);
        res.status(500).json({ message: "Internal server error" }); 
    }
};


const getcart = async (req, res) => {
    try {
        const userId = req.user._id;            
        const user = await userModel.findById(userId);
        if (user) {
            res.status(200).json({ cart: user.cart });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error("Error retrieving cart:", error);
        res.status(500).json({ message: "Internal server error" }); 
    }
};



const removecart = async (req, res) => {
    try {
        const userId = req.user._id;            
        const user = await userModel.findById(userId);
        if (user) {
            user.cart = [];
            await user.save();
            res.status(200).json({ message: "Cart removed successfully" });
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        console.error("Error removing cart:", error);
        res.status(500).json({ message: "Internal server error" }); 
    }
};

export { addtocart, getcart, removecart };