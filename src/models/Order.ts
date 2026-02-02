import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Optional for guest checkout
    items: [{
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
        image: { type: String }
    }],
    totalAmount: { type: Number, required: true },
    status: {
        type: Number,
        default: 0,
        enum: [0, 1, 2, 3] // 0: Received, 1: Preparing, 2: Out for Delivery, 3: Delivered
    },
    deliveryDetails: {
        firstName: String,
        lastName: String,
        address: String,
        city: String,
        zip: String,
    },
    paymentMethod: { type: String, enum: ['card', 'paypal', 'cod'], default: 'card' }
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
