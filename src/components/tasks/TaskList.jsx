import React from 'react';
import { TaskCard } from './TaskCard';
import { EmptyState } from '../common/EmptyState';

export function TaskList({
  tasks,
  totalCount,
  onStatusChange,
  onDeleteClick,
  onClearFilters,
}) {
  if (totalCount === 0) {
    return <EmptyState type="no-tasks" />;
  }

  if (tasks.length === 0) {
    return <EmptyState type="no-matches" onClearFilters={onClearFilters} />;
  }

  return (
    <section className="task-grid" aria-label="Task list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </section>
  );
}
