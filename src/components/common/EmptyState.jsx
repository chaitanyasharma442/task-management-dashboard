import React from 'react';
import { Link } from 'react-router-dom';

export function EmptyState({ type, onClearFilters }) {
  if (type === 'no-matches') {
    return (
      <div className="empty-state" role="status">
        <h3 className="empty-state__title">No matching tasks found</h3>
        <p className="empty-state__text">
          Try adjusting your search query or selected status and priority filters.
        </p>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={onClearFilters}
        >
          Clear Search &amp; Filters
        </button>
      </div>
    );
  }

  return (
    <div className="empty-state" role="status">
      <h3 className="empty-state__title">No tasks created yet</h3>
      <p className="empty-state__text">
        Create a task to get started.
      </p>
      <Link to="/tasks/new" className="btn btn--primary">
        Create task
      </Link>
    </div>
  );
}
