function Sidebar({navigationItems,setActiveItem,activeItem,} ) {
  

  return (
    <aside className="min-h-screen bg-slate-100 px-5 py-7">
      <a
        href="#today"
        className="mb-6 flex items-center gap-3 text-xl font-bold tracking-tight text-white"
      >
        <h1 className="text-blue-600">DayList </h1>

      </a>

      <nav aria-label="Task navigation" className="space-y-2">
        <h5 className="px-4 text-gray-500 ">Work space</h5>
        {navigationItems.map((item) => (
          <a
            key={item.label}
            href={`#${item.label.toLowerCase().replaceAll(' ', '-')}`}
            aria-current={activeItem === item.label ? 'page' : undefined}
            onClick={() => setActiveItem(item.label)}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
              activeItem === item.label
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-950/30'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            <span aria-hidden="true">{item.icon}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
