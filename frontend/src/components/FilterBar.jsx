import { SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "./ExpenseForm";

const filters = ["All", ...CATEGORIES];

const FilterBar = ({ activeCategory, onChange }) => {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
        <SlidersHorizontal size={17} />
        Filter by category
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(category)}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
                isActive
                  ? "border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default FilterBar;
