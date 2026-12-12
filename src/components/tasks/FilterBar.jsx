import React from 'react';
import {
  TASK_STATUSES,
  TASK_PRIORITIES,
  SORT_OPTIONS,
} from '../../constants/taskOptions';

export function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onClearFilters,
  visibleCount,
  totalCount,
}) {
  return (
    <section className="panel filter-panel" aria-label="Search and filter tasks">
      <div className="filter-grid">
        <div className="form-group">
          <label htmlFor="search-tasks" className="form-label">
            Search by Title
          </label>
          <input
            id="search-tasks"
            type="search"
            className="form-control"
            placeholder="Search task titles..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="filter-status" className="form-label">
            Status
          </label>
          <select
            id="filter-status"
            className="form-control"
            value={statusFilter}
            onChange={(event) => onStatusFilterChange(event.target.value)}
          >
            <option value="All">All</option>
            {TASK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="filter-priority" className="form-label">
            Priority
          </label>
          <select
            id="filter-priority"
            className="form-control"
            value={priorityFilter}
            onChange={(event) => onPriorityFilterChange(event.target.value)}
          >
            <option value="All">All</option>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="sort-tasks" className="form-label">
            Sort By
          </label>
          <select
            id="sort-tasks"
            className="form-control"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-footer">
        <p className="results-meta" aria-live="polite">
          Showing <strong>{visibleCount}</strong> of <strong>{totalCount}</strong>{' '}
          {totalCount === 1 ? 'task' : 'tasks'}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onClearFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    </section>
  );
}
