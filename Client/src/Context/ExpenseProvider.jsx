import { useEffect, useState } from "react";
import ExpenseContext from "./ExpenseContext";

const API_URL = import.meta.env.VITE_API_URL;

const ExpenseProvider = ({ children }) => {

    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // GET Expenses
    const getExpenses = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setExpenses(data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    // POST Expense
    const addExpense = async (expenseData) => {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expenseData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        setExpenses((prev) => [data, ...prev]);
    };

    // DELETE Expense
    const deleteExpense = async (id) => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        setExpenses((prev) =>
            prev.filter((expense) => expense._id !== id)
        );
    };

    // Fetch expenses on mount
    useEffect(() => {
         const getExpenses = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            setExpenses(data);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };
        getExpenses();
    }, []);

    // Calculate total
    const totalExpense = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    return (
        <ExpenseContext.Provider
            value={{
                expenses,
                loading,
                error,
                addExpense,
                getExpenses,
                deleteExpense,
                totalExpense
            }}
        >
            {children}
        </ExpenseContext.Provider>
    );
};

export default ExpenseProvider;