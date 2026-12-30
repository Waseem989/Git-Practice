function formatDueDate(dateValue) {
  const [year, month, day] = dateValue.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

function TaskList({ title, description, tasks, onToggleTask, onDeleteTask }) {
  return (
    <section className="mx-auto max-w-3xl" aria-labelledby="task-list-title">
      <header className="mb-7">
        <p className="text-sm font-medium text-violet-600">DayList</p>
        <h1 id="task-list-title" className="mt-1 text-3xl font-bold text-slate-900">
          {title}
        </h1>
        <p className="mt-2 text-slate-500">{description}</p>
      </header>

      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-semibold text-slate-800">Tasks</h2>
        <span className="text-sm text-slate-500">
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      {tasks.length > 0 ? (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/40 sm:gap-4"
            >
              <button
                type="button"
                aria-label={task.completed ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}
                aria-pressed={task.completed}
                onClick={() => onToggleTask(task.id)}
                className={`grid size-6 shrink-0 place-items-center rounded-full border-2 ${
                  task.completed
                    ? 'border-violet-600 bg-violet-600 text-white'
                    : 'border-slate-300 text-transparent hover:border-violet-500'
                }`}
              >
                ✓
              </button>
              <div className="min-w-0 flex-1">
                <p className={`truncate font-medium ${task.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}>
                  {task.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Due {formatDueDate(task.date)}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Delete ${task.title}`}
                onClick={() => onDeleteTask(task.id)}
                className="rounded-lg px-2 py-1 text-sm text-slate-400 hover:bg-red-50 hover:text-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center">
          <p className="font-medium text-slate-700">No tasks here yet</p>
          <p className="mt-1 text-sm text-slate-500">Tasks you add will show up in this list.</p>
        </div>
      )}
    </section>
  )
}

export default TaskList
