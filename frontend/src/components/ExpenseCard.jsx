import { CalendarDays, Pencil, Trash2 } from "lucide-react";

const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
};

const ExpenseCard = ({ expense, formatCurrency, isDeleting, onDelete, onEdit }) => {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-slate-950">{expense.title}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">
              {expense.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays size={14} />
              {formatDate(expense.date)}
            </span>
          </div>
        </div>
        <p className="shrink-0 text-lg font-bold text-slate-950">{formatCurrency(expense.amount)}</p>
      </div>

      {expense.description && (
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">{expense.description}</p>
      )}

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => onEdit(expense)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
        >
          <Pencil size={16} />
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(expense._id)}
          disabled={isDeleting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-rose-100 px-3 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Trash2 size={16} />
          {isDeleting ? "Deleting" : "Delete"}
        </button>
      </div>
    </article>
  );
};

export default ExpenseCard;
