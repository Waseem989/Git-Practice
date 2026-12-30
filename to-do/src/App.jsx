import { useEffect, useState } from "react";

const starterTodos = [
  { id: 1, text: "Plan the weekly priorities", completed: true },
  { id: 2, text: "Review project notes", completed: false },
  { id: 3, text: "Prepare tomorrow’s standup", completed: false },
];

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todo-items");
    return saved ? JSON.parse(saved) : starterTodos;
  });
  const [draft, setDraft] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todo-items", JSON.stringify(todos));
  }, [todos]);

  const submitTodo = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;

    setTodos((current) => [
      ...current,
      { id: Date.now(), text, completed: false },
    ]);
    setDraft("");
  };

  const toggleTodo = (id) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
  };

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <main className="mx-auto my-8 w-[calc(100%-28px)] max-w-[680px] font-sans text-[#263128] sm:my-16 sm:w-[calc(100%-40px)]">
      <header className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#788279]">
            Today
          </p>
          <h1 className="mt-0.5 font-serif text-4xl leading-none text-[#1b2721] sm:text-[52px]">
            My tasks
          </h1>
        </div>
        <div
          className="grid min-w-[74px] grid-cols-[auto_auto] items-baseline gap-x-[5px] text-[#788279]"
          aria-label={`${completedCount} of ${todos.length} tasks complete`}
        >
          <strong className="font-serif text-[32px] text-[#1b2721] sm:text-[38px]">
            {completedCount}
          </strong>
          <span className="text-[13px]">of {todos.length}</span>
        </div>
      </header>

      <form
        className="mb-5 grid grid-cols-[1fr_48px] gap-2.5"
        onSubmit={submitTodo}
      >
        <input
          className="h-12 rounded-md border border-[#dfe4dd] bg-white px-4 text-[#1b2721] outline-none placeholder:text-[#9aa29a] focus:border-[#789273] focus:ring-3 focus:ring-[#dbe8d8]"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a task..."
          aria-label="New task"
        />
        <button
          className="cursor-pointer rounded-md border-0 bg-[#4f704f] text-[28px] leading-none text-white hover:bg-[#405d40]"
          type="submit"
          aria-label="Add task"
        >
          +
        </button>
      </form>

      <div
        className="mb-2 flex gap-1 border-b border-[#dde2dc]"
        aria-label="Task filters"
      >
        {["all", "active", "completed"].map((option) => (
          <button
            type="button"
            key={option}
            className={`cursor-pointer border-x-0 border-t-0 border-b-2 bg-transparent px-3 py-2.5 pb-3 text-[13px] font-bold capitalize ${filter === option ? "border-[#4f704f] text-[#263728]" : "border-transparent text-[#7b837b]"}`}
            onClick={() => setFilter(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <section className="min-h-[220px]" aria-live="polite">
        {visibleTodos.length === 0 ? (
          <p className="py-12 text-center text-[#98a097]">No tasks here.</p>
        ) : (
          visibleTodos.map((todo) => (
            <article
              className="group grid min-h-16 grid-cols-[24px_1fr_32px] items-center gap-3 border-b border-[#edf0ec]"
              key={todo.id}
            >
              <button
                type="button"
                className={`flex h-[22px] w-[22px] cursor-pointer items-center justify-center rounded-full border-2 p-0 text-xs leading-[18px] text-white ${todo.completed ? "border-[#6f8a6e] bg-[#6f8a6e]" : "border-[#aeb8ad] bg-white"}`}
                onClick={() => toggleTodo(todo.id)}
                aria-label={
                  todo.completed
                    ? `Mark ${todo.text} active`
                    : `Complete ${todo.text}`
                }
              >
                {todo.completed ? "✓" : ""}
              </button>
              <span
                className={`text-left text-[16px] ${todo.completed ? "text-[#9ba39a] line-through" : "text-[#263128]"}`}
              >
                {todo.text}
              </span>
              <button
                type="button"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent text-[22px] text-[#a6ada5] opacity-100 hover:bg-[#f1eee8] hover:text-[#7a5148] focus-visible:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                onClick={() => deleteTodo(todo.id)}
                aria-label={`Delete ${todo.text}`}
              >
                ×
              </button>
            </article>
          ))
        )}
      </section>
    </main>
  );
}

export default App;
