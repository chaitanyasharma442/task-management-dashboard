import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { SummaryBar } from '../components/tasks/SummaryBar';
import { FilterBar } from '../components/tasks/FilterBar';
import { TaskList } from '../components/tasks/TaskList';
import { ConfirmDeleteModal } from '../components/common/ConfirmDeleteModal';

export function DashboardPage() {
  const {
    tasks,
    filteredTasks,
    summary,
    searchQuery,
    statusFilter,
    priorityFilter,
    sortBy,
    hasActiveFilters,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    setSortBy,
    clearFilters,
    updateTaskStatus,
    deleteTask,
  } = useTasks();

  const [taskToDelete, setTaskToDelete] = useState(null);

  const handleConfirmDelete = (taskId) => {
    deleteTask(taskId);
    setTaskToDelete(null);
  };

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1 className="page-header__title">Tasks</h1>
          <p className="page-header__subtitle">
            View and manage your tasks.
          </p>
        </div>
        <Link to="/tasks/new" className="btn btn--primary">
          New task
        </Link>
      </div>

      <SummaryBar summary={summary} />

      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        priorityFilter={priorityFilter}
        onPriorityFilterChange={setPriorityFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
        visibleCount={filteredTasks.length}
        totalCount={tasks.length}
      />

      <TaskList
        tasks={filteredTasks}
        totalCount={tasks.length}
        onStatusChange={updateTaskStatus}
        onDeleteClick={setTaskToDelete}
        onClearFilters={clearFilters}
      />

      {taskToDelete && (
        <ConfirmDeleteModal
          task={taskToDelete}
          onConfirm={handleConfirmDelete}
          onCancel={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}
