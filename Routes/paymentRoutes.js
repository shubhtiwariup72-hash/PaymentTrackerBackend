
import express from "express";
import Payment from "../Models/Payment.js";

const router = express.Router();


router.get("/payments", async (req, res) => {
    try {
        const payments = await Payment.find().sort({ date: -1 });

        res.status(200).json({
            success: true,
            totalAmount: payments.reduce((sum, { amount }) => sum + amount, 0),
            count: payments.length,
            data: payments,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch payments",
            error: error.message,
        });
    }
});


router.post("/payments", async (req, res) => {
    try {
        const { recipient, amount, description } = req.body;

        if (!recipient?.trim() || !description?.trim() || amount === undefined) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({
                success: false,
                message: "Amount must be a valid positive number",
            });
        }

        const payment = await Payment.create({ recipient, amount, description });

        res.status(201).json({
            success: true,
            message: "Payment added successfully",
            data: payment,
        });
    } catch (error) {
        const isValidationError = error.name === "ValidationError";

        res.status(isValidationError ? 400 : 500).json({
            success: false,
            message: isValidationError ? error.message : "Failed to add payment",
            ...(!isValidationError && { error: error.message }),
        });
    }
});

export default router;
