function App() {
  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-800">
      <aside className="w-40 shrink-0 border-r border-slate-200 bg-white p-4 sm:w-56 sm:p-6 lg:w-64">
        <h1 className="mb-10 text-xl font-bold text-violet-600 sm:text-2xl">Taskly</h1>

        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>
        <nav className="space-y-2" aria-label="Main navigation">
          <a
            href="#today"
            className="block rounded-lg bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700"
          >
            Today
          </a>
          <a
            href="#upcoming"
            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Upcoming
          </a>
          <a
            href="#all-tasks"
            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            All tasks
          </a>
        </nav>

        <p className="mb-3 mt-10 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Lists
        </p>
        <div className="space-y-3 px-4 text-sm text-slate-600">
          <p><span className="mr-3 text-violet-500">●</span>Work</p>
          <p><span className="mr-3 text-amber-500">●</span>Personal</p>
          <p><span className="mr-3 text-emerald-500">●</span>Ideas</p>
        </div>
      </aside>

      <main id="today" className="min-w-0 flex-1 p-4 sm:p-8 lg:p-10">
        <header className="mb-10 flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">Tuesday, June 18</p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">My tasks</h2>
          </div>
          <div className="grid size-10 place-items-center rounded-full bg-violet-100 font-semibold text-violet-700">
            J
          </div>
        </header>

        <section className="mx-auto max-w-3xl" aria-labelledby="tasks-heading">
          <div className="mb-5 flex items-center justify-between">
            <h3 id="tasks-heading" className="text-lg font-semibold text-slate-800">
              Today
            </h3>
            <span className="text-sm text-slate-500">3 tasks</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <span className="size-5 rounded-full border-2 border-slate-300" />
              <div>
                <p className="font-medium">Review project notes</p>
                <p className="mt-1 text-sm text-slate-500">9:30 AM · Work</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <span className="size-5 rounded-full border-2 border-slate-300" />
              <div>
                <p className="font-medium">Prepare for team meeting</p>
                <p className="mt-1 text-sm text-slate-500">11:00 AM · Work</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">
              <span className="size-5 rounded-full border-2 border-slate-300" />
              <div>
                <p className="font-medium">Pick up groceries</p>
                <p className="mt-1 text-sm text-slate-500">5:00 PM · Personal</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
