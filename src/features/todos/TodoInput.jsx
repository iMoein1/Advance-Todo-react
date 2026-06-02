import { useState } from "react";

export default function TodoInput({ onAddTodo }) {
  const [taskText, setTaskText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // جلوگیری از رفرش شدن صفحه هنگام ثبت فرم

    // جلوگیری از ثبت مقادیر خالی یا فقط Space
    if (taskText.trim() === "") return; 

    // ارسال متن به کامپوننت والد
    onAddTodo(taskText.trim());

    // پاک کردن اینپوت بعد از ثبت موفق
    setTaskText(""); 
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
      <input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="وظیفه جدیدی اضافه کنید..."
        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all duration-200 text-slate-700 placeholder:text-slate-400"
        aria-label="عنوان وظیفه جدید"
      />
      <button
        type="submit"
        disabled={!taskText.trim()}
        className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      >
        افزودن
      </button>
    </form>
  );
}