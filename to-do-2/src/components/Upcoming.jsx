import TaskList from './TaskList'

function Upcoming({ tasks, onToggleTask, onDeleteTask }) {
  return (
    <TaskList
      title="Upcoming tasks"
      description="Your tasks scheduled for the days ahead."
      tasks={tasks}
      onToggleTask={onToggleTask}
      onDeleteTask={onDeleteTask}
    />
  )
}

export default Upcoming
