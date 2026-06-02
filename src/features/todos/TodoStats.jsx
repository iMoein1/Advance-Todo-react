export default function TodoStats({ total, completed, onClearCompleted }) {
  // محاسبه درصد پیشرفت برای استفاده‌های گرافیکی در آینده
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-100 rounded-xl mt-6 text-sm">
      <div className="flex items-center gap-2 text-slate-600">
        <span className="font-semibold text-slate-800">{completed}</span>
        <span>از</span>
        <span className="font-semibold text-slate-800">{total}</span>
        <span>وظیفه تکمیل شده</span>
        {total > 0 && (
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium mr-1">
            {percentage}%
          </span>
        )}
      </div>

      {completed > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-red-500 hover:text-red-600 font-medium transition-colors duration-200 self-start sm:self-auto"
        >
          پاک‌سازی تکمیل‌شده‌ها
        </button>
      )}
    </div>
  );
}