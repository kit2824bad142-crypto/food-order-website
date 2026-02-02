import mongoose from "mongoose";

const RestaurantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 0 },
    deliveryTime: { type: String, required: true }, // e.g., "20-30 min"
    minOrder: { type: Number, required: true },
    tags: [String], // e.g., ["Italian", "Pizza"]
    menu: [{
        name: { type: String, required: true },
        description: { type: String },
        price: { type: Number, required: true },
        image: { type: String },
        category: { type: String }
    }],
}, { timestamps: true });

export default mongoose.models.Restaurant || mongoose.model("Restaurant", RestaurantSchema);
