export const TASK_STATUSES = ['To Do', 'In Progress', 'Completed'];

export const TASK_PRIORITIES = ['Low', 'Medium', 'High'];

export const PRIORITY_WEIGHT = {
  High: 3,
  Medium: 2,
  Low: 1,
};

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'priority-desc', label: 'Priority: High to Low' },
  { value: 'priority-asc', label: 'Priority: Low to High' },
];

export const DEFAULT_STATUS = 'To Do';
export const DEFAULT_PRIORITY = 'Medium';

export const TITLE_MIN_LENGTH = 3;
export const TITLE_MAX_LENGTH = 100;
export const DESCRIPTION_MAX_LENGTH = 500;

export const STORAGE_KEY = 'task_management_dashboard_tasks_v1';
