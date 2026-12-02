import { useState } from "react";
import {
  Trash2,
  Utensils,
  Plane,
  ShoppingBag,
  Layers,
  Receipt,
  Loader2
} from "lucide-react";
import useExpense from "../Context/useExpense";

const CATEGORY_STYLES = {
  Food: { icon: Utensils, badge: "bg-orange-50 text-orange-600 border-orange-200/60", iconBg: "bg-orange-100 text-orange-600" },
  Travel: { icon: Plane, badge: "bg-blue-50 text-blue-600 border-blue-200/60", iconBg: "bg-blue-100 text-blue-600" },
  Shopping: { icon: ShoppingBag, badge: "bg-purple-50 text-purple-600 border-purple-200/60", iconBg: "bg-purple-100 text-purple-600" },
  Others: { icon: Layers, badge: "bg-slate-100 text-slate-600 border-slate-200/60", iconBg: "bg-slate-100 text-slate-600" },
};

const ExpenseList = () => {
  const { expenses, loading, deleteExpense } = useExpense();
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    try {
      setDeletingId(id);
      await deleteExpense(id);
    } finally {
      setDeletingId(null);
    }
  };

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 max-w-2xl mx-auto space-y-3">
        <div className="h-5 w-36 bg-slate-200 rounded-md animate-pulse mb-4" />
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="flex items-center justify-between p-4 rounded-xl border border-slate-100 animate-pulse"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-100" />
              <div className="space-y-2">
                <div className="h-4 w-32 bg-slate-200 rounded" />
                <div className="h-3 w-16 bg-slate-100 rounded" />
              </div>
            </div>
            <div className="h-5 w-20 bg-slate-200 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs max-w-2xl mx-auto overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Expense List</h2>
          <p className="text-xs text-slate-500">
            {expenses.length} {expenses.length === 1 ? "transaction" : "transactions"} recorded
          </p>
        </div>
      </div>

      {/* Content */}
      {expenses.length === 0 ? (
        <div className="p-12 text-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
            <Receipt className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-slate-800">No expenses found</h3>
          <p className="text-xs text-slate-400 mt-1">
            Add your first expense above to start tracking.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {expenses.map((expense) => {
            const style = CATEGORY_STYLES[expense.category] || CATEGORY_STYLES.Others;
            const Icon = style.icon;
            const isDeleting = deletingId === expense._id;

            return (
              <div
                key={expense._id}
                className="px-6 py-4 hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-4 group"
              >
                {/* Left: Icon + Title + Category Badge */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className={`p-2.5 rounded-xl shrink-0 ${style.iconBg}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-slate-900 truncate">
                      {expense.title}
                    </h3>
                    <span
                      className={`inline-block mt-1 text-[11px] font-medium px-2 py-0.5 rounded-md border ${style.badge}`}
                    >
                      {expense.category}
                    </span>
                  </div>
                </div>

                {/* Right: Amount + Delete Button */}
                <div className="flex items-center gap-4 shrink-0">
                  <p className="text-sm font-bold text-slate-900">
                    {formatAmount(expense.amount)}
                  </p>

                  <button
                    onClick={() => handleDelete(expense._id)}
                    disabled={isDeleting}
                    title="Delete expense"
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isDeleting ? (
                      <Loader2 className="w-4 h-4 animate-spin text-rose-500" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExpenseList;