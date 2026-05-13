import { AlertCircle, BarChart3, RefreshCcw, WalletCards } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ExpenseForm, { CATEGORIES } from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import FilterBar from "../components/FilterBar";
import SummaryCards from "../components/SummaryCards";
import {
  createExpense,
  deleteExpense,
  getExpenses,
  updateExpense
} from "../services/expenseService";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2
  }).format(Number(amount || 0));
};

const calculateMostUsedCategory = (expenses) => {
  if (!expenses.length) {
    return "None";
  }

  const categoryCounts = expenses.reduce((counts, expense) => {
    counts[expense.category] = (counts[expense.category] || 0) + 1;
    return counts;
  }, {});

  return Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0][0];
};

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");

  const fetchExpenses = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getExpenses();
      setExpenses(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load expenses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const filteredExpenses = useMemo(() => {
    if (activeCategory === "All") {
      return expenses;
    }

    return expenses.filter((expense) => expense.category === activeCategory);
  }, [activeCategory, expenses]);

  const categorySummary = useMemo(() => {
    const totals = CATEGORIES.map((category) => {
      const amount = expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + Number(expense.amount), 0);

      return { category, amount };
    });

    const highestAmount = Math.max(...totals.map((item) => item.amount), 0);

    return totals.map((item) => ({
      ...item,
      percent: highestAmount ? Math.round((item.amount / highestAmount) * 100) : 0
    }));
  }, [expenses]);

  const summaryCards = useMemo(() => {
    const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
    const highestExpense = expenses.reduce(
      (highest, expense) => (Number(expense.amount) > Number(highest.amount || 0) ? expense : highest),
      {}
    );

    return [
      {
        type: "total",
        label: "Total Expenses",
        value: formatCurrency(total),
        caption: "All tracked spending"
      },
      {
        type: "transactions",
        label: "Total Transactions",
        value: expenses.length,
        caption: "Expense records saved"
      },
      {
        type: "highest",
        label: "Highest Expense",
        value: highestExpense.amount ? formatCurrency(highestExpense.amount) : "$0.00",
        caption: highestExpense.title || "No transaction yet"
      },
      {
        type: "category",
        label: "Most Used Category",
        value: calculateMostUsedCategory(expenses),
        caption: "Based on transaction count"
      }
    ];
  }, [expenses]);

  const handleSubmit = async (expense) => {
    setIsSaving(true);
    setError("");

    try {
      if (editingExpense) {
        const updatedExpense = await updateExpense(editingExpense._id, expense);
        setExpenses((current) =>
          current.map((item) => (item._id === updatedExpense._id ? updatedExpense : item))
        );
        setEditingExpense(null);
      } else {
        const createdExpense = await createExpense(expense);
        setExpenses((current) => [createdExpense, ...current]);
      }

      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save expense.");
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setError("");

    try {
      await deleteExpense(id);
      setExpenses((current) => current.filter((expense) => expense._id !== id));

      if (editingExpense?._id === id) {
        setEditingExpense(null);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete expense.");
    } finally {
      setDeletingId("");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f8fb]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                <WalletCards size={16} />
                Expense Tracker
              </div>
              <h1 className="max-w-3xl text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
                Clean spending dashboard
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-500">
                Track expenses, organize categories, and keep your totals visible at a glance.
              </p>
            </div>

            <button
              type="button"
              onClick={fetchExpenses}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
            >
              <RefreshCcw size={17} />
              Refresh
            </button>
          </div>
        </header>

        <SummaryCards cards={summaryCards} />

        <div className="grid gap-6 xl:grid-cols-[390px_1fr]">
          <div className="space-y-6">
            <ExpenseForm
              editingExpense={editingExpense}
              isSaving={isSaving}
              onCancelEdit={() => setEditingExpense(null)}
              onSubmit={handleSubmit}
            />

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
              <div className="mb-5 flex items-center gap-2">
                <div className="rounded-xl bg-emerald-50 p-2 text-emerald-700">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                    Summary
                  </p>
                  <h2 className="text-lg font-bold text-slate-950">Expenses by category</h2>
                </div>
              </div>

              <div className="space-y-4">
                {categorySummary.map((item) => (
                  <div key={item.category}>
                    <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                      <span className="font-semibold text-slate-700">{item.category}</span>
                      <span className="font-bold text-slate-950">{formatCurrency(item.amount)}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <FilterBar activeCategory={activeCategory} onChange={setActiveCategory} />

            {error && !loading && (
              <div className="flex items-start gap-3 rounded-2xl border border-rose-100 bg-rose-50 p-4 text-rose-700">
                <AlertCircle className="mt-0.5 shrink-0" size={18} />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            <ExpenseList
              deletingId={deletingId}
              error=""
              expenses={filteredExpenses}
              formatCurrency={formatCurrency}
              loading={loading}
              onDelete={handleDelete}
              onEdit={setEditingExpense}
            />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
