import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { TASK_STATUSES } from '../constants/taskOptions';
import { formatDateTime } from '../utils/dateUtils';
import { useTasks } from '../hooks/useTasks';
import { Badge } from '../components/common/Badge';
import { ConfirmDeleteModal } from '../components/common/ConfirmDeleteModal';

export function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTaskById, updateTaskStatus, deleteTask } = useTasks();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const modalRef = useRef(null);

  const task = getTaskById(id);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    modalRef.current?.querySelector('.task-modal__close')?.focus();
    document.body.style.overflow = 'hidden';

    const handleTab = (event) => {
      if (event.key !== 'Tab' || !modalRef.current) return;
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
    };

    window.addEventListener('keydown', handleTab);
    return () => {
      window.removeEventListener('keydown', handleTab);
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  useEffect(() => {
    if (showDeleteModal) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') navigate('/');
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [navigate, showDeleteModal]);

  if (!task) {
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
          className="task-modal task-modal--detail"
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-detail-dialog-title"
        >
          <header className="task-modal__header">
            <h1 id="task-detail-dialog-title" className="task-modal__title">Task not found</h1>
            <button
              type="button"
              className="task-modal__close"
              aria-label="Close task details"
              onClick={() => navigate('/')}
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </header>
          <p className="empty-state__text">
            This task does not exist or has already been deleted.
          </p>
          <button type="button" className="btn btn--secondary" onClick={() => navigate('/')}>
            Back to dashboard
          </button>
        </section>
      </div>
    );
  }

  const handleConfirmDelete = (taskId) => {
    deleteTask(taskId);
    setShowDeleteModal(false);
    navigate('/');
  };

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
        className="task-modal task-modal--detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-dialog-title"
      >
        <header className="task-modal__header">
          <h2 id="task-detail-dialog-title" className="task-modal__title">Task details</h2>
          <button
            type="button"
            className="task-modal__close"
            aria-label="Close task details"
            onClick={() => navigate('/')}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </header>

        <article className="detail-card">
          <div className="detail-card__top">
            <div className="badge-group">
              <Badge value={task.status} />
              <Badge value={task.priority} label={`${task.priority} Priority`} />
            </div>
            <div className="detail-card__actions">
              <Link to={`/tasks/${task.id}/edit`} className="btn btn--secondary btn--sm">
                Edit Task
              </Link>
              <button
                type="button"
                className="btn btn--danger btn--sm"
                onClick={() => setShowDeleteModal(true)}
              >
                Delete
              </button>
            </div>
          </div>

          <h1 className="detail-card__title">{task.title}</h1>

          <div className="detail-card__section">
            <h2 className="detail-card__section-title">Description</h2>
            {task.description ? (
              <p className="detail-card__description">{task.description}</p>
            ) : (
              <p className="detail-card__description detail-card__description--empty">
                No description provided.
              </p>
            )}
          </div>

          <div className="detail-card__meta-grid">
            <div className="form-group">
              <label htmlFor="detail-status-select" className="form-label">
                Quick Status Update
              </label>
              <select
                id="detail-status-select"
                className="form-control"
                value={task.status}
                onChange={(event) => updateTaskStatus(task.id, event.target.value)}
              >
                {TASK_STATUSES.map((statusOption) => (
                  <option key={statusOption} value={statusOption}>
                    {statusOption}
                  </option>
                ))}
              </select>
            </div>

            <div className="detail-meta-item">
              <span className="detail-meta-item__label">Created At</span>
              <span className="detail-meta-item__value">
                {formatDateTime(task.createdAt) || 'N/A'}
              </span>
            </div>

            <div className="detail-meta-item">
              <span className="detail-meta-item__label">Task ID</span>
              <code className="detail-meta-item__code">{task.id}</code>
            </div>
          </div>
        </article>

        {showDeleteModal && (
          <ConfirmDeleteModal
            task={task}
            onConfirm={handleConfirmDelete}
            onCancel={() => setShowDeleteModal(false)}
          />
        )}
      </section>
    </div>
  );
}
