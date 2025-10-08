import mongoose from "mongoose";

const orderschema = new mongoose.Schema({
    userId: { type: String, required: true },
    products: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: "Food" },
            quantity: { type: Number, default: 1 },
        },
    ],
    amount: { type: Number, required: true },
    address: { type: Object, required: true },
    status: { type: String, default: "pending" },
    paymentMethod: { type: String, required: true },
    paymentStatus: { type: String, default: "pending" },
    isPaid: { type: Boolean, default: false },
    date: { type: Date, default: Date.now() },
}, { timestamps: true });


const ordermodel = mongoose.model("Order", orderschema);

export { orderschema };
export default ordermodel;