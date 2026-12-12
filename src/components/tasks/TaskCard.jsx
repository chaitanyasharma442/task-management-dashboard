import React from 'react';
import { Link } from 'react-router-dom';
import { TASK_STATUSES } from '../../constants/taskOptions';
import { formatCreatedDate } from '../../utils/dateUtils';
import { Badge } from '../common/Badge';

export function TaskCard({ task, onStatusChange, onDeleteClick }) {
  const statusSelectId = `status-select-${task.id}`;

  return (
    <article className="task-card" aria-label={`Task: ${task.title}`}>
      <div className="task-card__header">
        <div className="badge-group">
          <Badge value={task.status} />
          <Badge value={task.priority} label={`${task.priority} Priority`} />
        </div>
        {task.createdAt && (
          <time className="task-card__date" dateTime={task.createdAt}>
            {formatCreatedDate(task.createdAt)}
          </time>
        )}
      </div>

      <h3
        className={`task-card__title ${
          task.status === 'Completed' ? 'task-card__title--completed' : ''
        }`}
      >
        <Link to={`/tasks/${task.id}`} className="task-card__title-link">
          {task.title}
        </Link>
      </h3>

      {task.description ? (
        <p className="task-card__description">{task.description}</p>
      ) : (
        <p className="task-card__description task-card__description--empty">
          No description provided.
        </p>
      )}

      <div className="task-card__footer">
        <div className="task-card__status-control">
          <label htmlFor={statusSelectId} className="sr-only">
            Change status for {task.title}
          </label>
          <select
            id={statusSelectId}
            className="form-control form-control--compact"
            value={task.status}
            onChange={(event) => onStatusChange(task.id, event.target.value)}
          >
            {TASK_STATUSES.map((statusOption) => (
              <option key={statusOption} value={statusOption}>
                {statusOption}
              </option>
            ))}
          </select>
        </div>

        <div className="task-card__actions">
          <Link to={`/tasks/${task.id}/edit`} className="btn btn--secondary btn--sm">
            Edit
          </Link>
          <button
            type="button"
            className="btn btn--ghost btn--sm task-card__delete"
            onClick={() => onDeleteClick(task)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
