import TaskList from './TaskList'

function Alltask({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <TaskList
      title="All tasks"
      description="Every task you’ve added, all in one place."
      tasks={tasks}
      onToggleTask={onToggleTask}
      onDeleteTask={onDeleteTask}
    />
  )
}

export default Alltask
