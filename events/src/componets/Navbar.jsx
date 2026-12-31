function Navbar() {
  return (
    <nav className="flex items-center  gap-3 justify-center
     bg-white px-6 py-4 shadow-sm">
      <a href="#home" className="text-xl font-bold text-slate-800">
        Events
      </a>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
        >
          Events
        </button>
        <button
          type="button"
          className="rounded-lg  px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 border border-slate-300"
        >
          Forms Function
        </button>
      </div>
    </nav>
  )
}

export default Navbar
