import { Wallet, Calendar } from "lucide-react";

const Header = () => {
  const fullDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <header className="bg-white border-b border-slate-200/80 px-4 sm:px-6 py-4">
      <div className="max-w-2xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2.5">
          <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-xs">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight text-slate-900 block leading-none">
              Expense<span className="text-indigo-600">Flow</span>
            </span>
            <span className="text-[11px] text-slate-400 font-medium">
              Personal Finance Tracker
            </span>
          </div>
        </div>

        {/* Right Side: Full Date Badge */}
        <div className="inline-flex items-center gap-2 bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-semibold px-3 py-2 rounded-xl self-start sm:self-auto">
          <Calendar className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>{fullDate}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;