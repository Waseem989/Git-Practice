import { useState } from 'react'
import TaskList from './TaskList'

function getLocalDate() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function TodayTask({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState(getLocalDate)

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    onAddTask(trimmedTitle, date)
    setTitle('')
    setDate(getLocalDate())
  }

  return (
    <div className="mx-auto max-w-3xl">
      <TaskList
        title="Today tasks"
        description="Capture what you need to do and keep your day on track."
        tasks={tasks}
        onToggleTask={onToggleTask}
        onDeleteTask={onDeleteTask}
      />

      <form
        onSubmit={handleSubmit}
        className="mt-7 rounded-xl border border-slate-200 bg-white p-4 shadow-sm shadow-slate-200/40 sm:p-5"
      >
        <h2 className="mb-4 font-semibold text-slate-800">Add a task</h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="task-title">Task name</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What do you need to do?"
            required
            maxLength={120}
            className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          <label className="sr-only" htmlFor="task-date">Due date</label>
          <input
            id="task-date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            required
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          />
          <button
            type="submit"
            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-violet-300 focus:ring-offset-2"
          >
            Add task
          </button>
        </div>
      </form>
    </div>
  )
}

export default TodayTask
