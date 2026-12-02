import Expense from "../models/Expense.js";

export const addExpense = async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        if (!title || !category || amount === undefined ||
            amount === null || amount === "") {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const expense = await Expense.create({
            title,
            amount,
            category
        });

        res.status(201).json(expense);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


export const getExpenses = async (req, res) => {
    try {
        const expenses = await Expense.find().sort({ createdAt: -1 });

        res.status(200).json(expenses);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteExpense = async (req, res) => {
    try {
        const expense = await Expense.findByIdAndDelete(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};