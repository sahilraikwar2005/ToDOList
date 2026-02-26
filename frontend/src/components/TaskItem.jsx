import { deleteTask, updateTask } from "../api/taskApi";

function TaskItem({ task, fetchTasks }) {
  const handleDelete = async () => {
    try {
      await deleteTask(task._id);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const handleToggle = async () => {
    try {
      await updateTask(task._id, {
        completed: !task.completed,
      });
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="task-item">
      <span
        className={`task-title ${task.completed ? "completed" : ""}`}
      >
        {task.title}
      </span>

      <div>
        <button onClick={handleToggle} className="action-btn">
          ✔
        </button>
        <button onClick={handleDelete} className="action-btn">
          ❌
        </button>
      </div>
    </div>
  );
}

export default TaskItem;