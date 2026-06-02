import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete, onEdit }) { // اضافه شدن onEdit
  if (todos.length === 0) {
    return (
      <div className="mt-8 text-center p-8 border-2 border-dashed border-slate-200 rounded-xl">
        <p className="text-slate-500">هیچ وظیفه‌ای ثبت نشده است. کارهای امروز را اضافه کنید!</p>
      </div>
    );
  }

  return (
    <ul className="mt-6 flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit} // پاس دادن به کامپوننت نهایی
        />
      ))}
    </ul>
  );
}