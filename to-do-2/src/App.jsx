import { useEffect, useState } from 'react'
import { FaTasks } from 'react-icons/fa'
import { MdOutlineAddTask } from 'react-icons/md'
import { LuAlarmClockPlus } from 'react-icons/lu'
import Sidebar from './components/Sidebar'
import TodayTask from './components/TodayTask'
import Upcoming from './components/Upcoming'
import Alltask from './components/Alltask'

const STORAGE_KEY = 'daylist-tasks'

function getLocalDate() {
  const date = new Date()
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function loadTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY)
    if (!storedTasks) return []

    const parsedTasks = JSON.parse(storedTasks)
    if (!Array.isArray(parsedTasks)) {
      console.error('Saved tasks are invalid: expected a list of tasks.')
      return []
    }

    return parsedTasks.filter(
      (task) =>
        task &&
        typeof task.id === 'string' &&
        typeof task.title === 'string' &&
        typeof task.date === 'string' &&
        typeof task.completed === 'boolean',
    )
  } catch (error) {
    console.error('Could not load saved tasks from local storage.', error)
    return []
  }
}

function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [activeItem, setActiveItem] = useState('Today tasks')
  const today = getLocalDate()

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (error) {
      console.error('Could not save tasks to local storage.', error)
    }
  }, [tasks])

  function addTask(title, date) {
    const task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title,
      date,
      completed: false,
    }
    setTasks((currentTasks) => [...currentTasks, task])
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  const navigationItems = [
    { icon: <FaTasks />, label: 'Today tasks' },
    { icon: <LuAlarmClockPlus />, label: 'Upcoming task' },
    { icon: <MdOutlineAddTask />, label: 'All task' },
  ]

  let activeView
  if (activeItem === 'Today tasks') {
    activeView = (
      <TodayTask
        tasks={tasks.filter((task) => task.date === today)}
        onAddTask={addTask}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    )
  } else if (activeItem === 'Upcoming task') {
    activeView = (
      <Upcoming
        tasks={tasks.filter((task) => task.date > today)}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    )
  } else {
    activeView = (
      <Alltask
        tasks={tasks}
        onToggleTask={toggleTask}
        onDeleteTask={deleteTask}
      />
    )
  }

  return (
    <div className="flex min-h-screen w-full">
      <div className="w-64 shrink-0">
        <Sidebar
          navigationItems={navigationItems}
          activeItem={activeItem}
          setActiveItem={setActiveItem}
        />
      </div>
      <div className="min-w-0 flex-1 bg-slate-50 p-5 sm:p-8">{activeView}</div>
    </div>
  )
}

export default App
