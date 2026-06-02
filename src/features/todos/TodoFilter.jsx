export default function TodoFilter({ filter, onFilterChange }) {
  const filters = [
    { id: "all", label: "همه" },
    { id: "active", label: "در حال انجام" },
    { id: "completed", label: "تکمیل شده" },
  ];

  return (
    <div className="flex items-center gap-2 mb-6 p-1 bg-slate-100 rounded-xl w-fit">
      {filters.map((f) => (
        <button
          key={f.id}
          onClick={() => onFilterChange(f.id)}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
            filter === f.id
              ? "bg-white text-blue-600 shadow-sm"
              : "text-slate-500 hover:text-slate-700 hover:bg-slate-200/50"
          }`}
          aria-pressed={filter === f.id}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}