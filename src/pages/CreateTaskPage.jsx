import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { TaskForm } from '../components/tasks/TaskForm';

export function CreateTaskPage() {
  const { addTask } = useTasks();
  const navigate = useNavigate();
  const [createdTask, setCreatedTask] = useState(null);
  const modalRef = useRef(null);

  const handleCreateTask = (data) => {
    const newTask = addTask(data);
    setCreatedTask(newTask);
  };

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const titleInput = modalRef.current?.querySelector('#task-title');
    titleInput?.focus();
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        navigate('/');
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href]'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [navigate]);

  return (
    <div
      className="task-modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) navigate('/');
      }}
    >
      <section
        ref={modalRef}
        className="task-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="create-task-title"
      >
        <header className="task-modal__header">
          <h1 id="create-task-title" className="task-modal__title">Create task</h1>
          <button
            type="button"
            className="task-modal__close"
            aria-label="Close create task dialog"
            onClick={() => navigate('/')}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        {createdTask && (
          <div className="success-banner" role="status">
            <div>
              <strong>Task created:</strong> &ldquo;{createdTask.title}&rdquo; has been added.
            </div>
            <div className="success-banner__actions">
              <Link to={`/tasks/${createdTask.id}`} className="btn btn--ghost btn--sm">
                View Task
              </Link>
              <Link to="/" className="btn btn--secondary btn--sm">
                Go to Dashboard
              </Link>
            </div>
          </div>
        )}

        <TaskForm
          mode="create"
          onSubmitTask={handleCreateTask}
          onCancel={() => navigate('/')}
        />
      </section>
    </div>
  );
}
