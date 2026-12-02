import { Wallet, TrendingDown } from "lucide-react";
import useExpense from "../Context/useExpense";

const TotalExpense = () => {
  const { totalExpense } = useExpense();

  const formattedTotal = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(totalExpense) || 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 max-w-2xl mx-auto">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Total Expenses
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {formattedTotal}
          </h1>
          <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Cumulative spending recorded</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
          <Wallet className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default TotalExpense;