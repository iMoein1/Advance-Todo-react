import { useState } from "react";
import Layout from "./components/layout/Layout";
import TodoInput from "./features/todos/TodoInput";
import TodoList from "./features/todos/TodoList";
import TodoFilter from "./features/todos/TodoFilter";
import TodoStats from "./features/todos/TodoStats";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [todos, setTodos] = useLocalStorage("todo-list-storage", []);
  const [filter, setFilter] = useState("all");

  const handleAddTodo = (text) => {
    // حل مشکل هاست: تولید ID یکتا بدون نیاز به سرویس‌های امنیتی مرورگر
    const uniqueId = Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
    
    const newTodo = {
      id: uniqueId,
      text,
      completed: false,
    };
    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleEditTodo = (id, newText) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  const handleClearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter((todo) => todo.completed).length;

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <Layout>
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">مدیریت وظایف</h1>
          <p className="text-slate-500 mt-1 text-sm sm:text-base">
            کارهای امروز خود را برنامه‌ریزی کنید.
          </p>
        </header>

        <TodoInput onAddTodo={handleAddTodo} />
        
        {totalTodos > 0 && (
          <div className="mt-8 border-t border-slate-100 pt-6">
            <TodoFilter filter={filter} onFilterChange={setFilter} />
          </div>
        )}
        
        <TodoList
          todos={filteredTodos}
          onToggle={handleToggleTodo}
          onDelete={handleDeleteTodo}
          onEdit={handleEditTodo}
        />

        {totalTodos > 0 && (
          <TodoStats
            total={totalTodos}
            completed={completedTodos}
            onClearCompleted={handleClearCompleted}
          />
        )}
      </div>
    </Layout>
  );
}

export default App;