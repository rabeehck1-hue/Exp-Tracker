import { useContext } from "react";
import ExpenseContext from "../Context/ExpenseContext";

const useExpense = () => {

    const context = useContext(ExpenseContext);

    if (!context) {
        throw new Error(
            "useExpense must be used inside ExpenseProvider"
        );
    }

    return context;
};

export default useExpense;