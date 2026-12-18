
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
    {
        recipient: {
            type: String,
            required: [true, "Recipient is required"],
            trim: true,
        },
        amount: {
            type: Number,
            required: [true, "Amount is required"],
            validate: {
                validator: (value) => Number.isFinite(value) && value > 0,
                message: "Amount must be a valid positive number",
            },
        },
        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
        },
        date: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export default mongoose.model("Payment", paymentSchema);
