import { useState, useRef, useEffect } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);

  // فوکوس خودکار روی اینپوت به محض ورود به حالت ویرایش
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleSave = () => {
    if (editText.trim() === "") {
      setEditText(todo.text); // اگر خالی بود، به متن قبلی برگردد
      setIsEditing(false);
      return;
    }
    onEdit(todo.id, editText.trim());
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditText(todo.text); // انصراف از تغییرات
      setIsEditing(false);
    }
  };

  // اگر تسک در حالت ویرایش باشد، این رابط کاربری رندر می‌شود
  if (isEditing) {
    return (
      <li className="flex items-center gap-3 p-3 bg-blue-50/50 border border-blue-200 rounded-xl transition-all">
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleSave} // اگر کاربر جای دیگری کلیک کرد، خودکار ذخیره شود
          onKeyDown={handleKeyDown}
          className="flex-1 px-3 py-1.5 bg-white border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 text-sm"
        />
        <div className="flex gap-1">
          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-blue-600 text-white text-xs font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            ذخیره
          </button>
          <button
            onClick={() => {
              setEditText(todo.text);
              setIsEditing(false);
            }}
            className="px-3 py-1.5 bg-slate-200 text-slate-600 text-xs font-medium rounded-lg hover:bg-slate-300 transition-colors"
          >
            لغو
          </button>
        </div>
      </li>
    );
  }

  // حالت عادی نمایش تسک
  return (
    <li className="group flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl hover:shadow-md hover:border-slate-200 transition-all duration-200">
      <label className="flex items-center gap-3 cursor-pointer flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer transition-colors"
        />
        <span
          className={`text-slate-700 select-none transition-all duration-200 ${
            todo.completed ? "line-through text-slate-400" : ""
          }`}
        >
          {todo.text}
        </span>
      </label>

      <div className="flex items-center gap-1">
        {/* دکمه جدید ویرایش - فقط برای کارهای تکمیل‌نشده معنی دارد */}
        {!todo.completed && (
          <button
            onClick={() => setIsEditing(true)}
            className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 focus:opacity-100 focus:outline-none"
            aria-label="ویرایش وظیفه"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200 focus:opacity-100 focus:outline-none"
          aria-label="حذف وظیفه"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </li>
  );
}