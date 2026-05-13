import { ArrowUpRight, BadgeDollarSign, Layers3, Receipt, Trophy } from "lucide-react";

const iconMap = {
  total: BadgeDollarSign,
  transactions: Receipt,
  highest: Trophy,
  category: Layers3
};

const accentMap = {
  total: "bg-blue-50 text-blue-700",
  transactions: "bg-emerald-50 text-emerald-700",
  highest: "bg-amber-50 text-amber-700",
  category: "bg-rose-50 text-rose-700"
};

const SummaryCards = ({ cards }) => {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = iconMap[card.type] || ArrowUpRight;

        return (
          <article
            key={card.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">{card.label}</p>
                <p className="mt-3 break-words text-2xl font-bold text-slate-950">{card.value}</p>
              </div>
              <div className={`rounded-2xl p-3 ${accentMap[card.type]}`}>
                <Icon size={22} />
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">{card.caption}</p>
          </article>
        );
      })}
    </section>
  );
};

export default SummaryCards;
