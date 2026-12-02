
import ExpenseForm from "./Componets/ExpenseForm";
import ExpenseList from "./Componets/ExpenseList";
import TotalExpense from "./Componets/TotalExpense";
import Headers from "./Componets/Headers";

const App = () => {
    return (
        <div>
            <Headers />

            <TotalExpense />

            <ExpenseForm />

            <ExpenseList />
        </div>
    );
};

export default App;
