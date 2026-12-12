import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { TaskForm } from '../components/tasks/TaskForm';

export function EditTaskPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTask } = useTasks();

  const task = getTaskById(id);

  if (!task) {
    return (
      <div className="page-narrow">
        <div className="empty-state" role="status">
          <h1 className="empty-state__title">Task not found</h1>
          <p className="empty-state__text">
            The task you are trying to edit does not exist or may have been deleted.
          </p>
          <Link to="/" className="btn btn--primary">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const handleUpdateTask = (data) => {
    updateTask(task.id, data);
    navigate(`/tasks/${task.id}`);
  };

  return (
    <div className="page-narrow page-stack">
      <div className="page-header">
        <div>
          <Link to={`/tasks/${task.id}`} className="back-link">
            ← Back to Task Details
          </Link>
          <h1 className="page-header__title">Edit Task</h1>
          <p className="page-header__subtitle">
            Update the title, description, status, or priority for this task.
          </p>
        </div>
      </div>

      <section className="panel">
        <TaskForm
          mode="edit"
          initialValues={task}
          onSubmitTask={handleUpdateTask}
          onCancel={() => navigate(`/tasks/${task.id}`)}
        />
      </section>
    </div>
  );
}
