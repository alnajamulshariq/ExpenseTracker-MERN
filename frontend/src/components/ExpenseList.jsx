import { Pencil, ReceiptText, Trash2 } from "lucide-react";
import ExpenseCard from "./ExpenseCard";

const formatDate = (date) => {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(date));
};

const LoadingRows = () => {
  return (
    <div className="space-y-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-16 animate-pulse rounded-xl bg-slate-100" />
      ))}
    </div>
  );
};

const EmptyState = () => {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
      <div className="mb-4 rounded-2xl bg-white p-4 text-blue-600 shadow-sm">
        <ReceiptText size={28} />
      </div>
      <h3 className="text-lg font-bold text-slate-950">No expenses found</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        Add your first expense or switch the category filter to see more records.
      </p>
    </div>
  );
};

const ExpenseList = ({
  deletingId,
  expenses,
  error,
  formatCurrency,
  loading,
  onDelete,
  onEdit
}) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">Transactions</p>
          <h2 className="mt-1 text-xl font-bold text-slate-950">Expense history</h2>
        </div>
        <p className="text-sm text-slate-500">{expenses.length} shown</p>
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {error}
        </div>
      )}

      {loading ? (
        <LoadingRows />
      ) : expenses.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-xl border border-slate-200 lg:block">
            <table className="w-full border-collapse text-left">
              <thead className="bg-slate-50 text-sm text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Title</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {expenses.map((expense) => (
                  <tr key={expense._id} className="transition hover:bg-slate-50">
                    <td className="px-4 py-4">
                      <p className="font-semibold text-slate-950">{expense.title}</p>
                      {expense.description && (
                        <p className="mt-1 max-w-md truncate text-sm text-slate-500">
                          {expense.description}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-slate-500">{formatDate(expense.date)}</td>
                    <td className="px-4 py-4 font-bold text-slate-950">
                      {formatCurrency(expense.amount)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(expense)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                          aria-label={`Edit ${expense.title}`}
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(expense._id)}
                          disabled={deletingId === expense._id}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose-100 text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
                          aria-label={`Delete ${expense.title}`}
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 lg:hidden">
            {expenses.map((expense) => (
              <ExpenseCard
                key={expense._id}
                expense={expense}
                formatCurrency={formatCurrency}
                isDeleting={deletingId === expense._id}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default ExpenseList;
