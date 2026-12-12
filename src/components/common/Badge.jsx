import React from 'react';

const VARIANT_CLASSES = {
  'To Do': 'badge--status-todo',
  'In Progress': 'badge--status-progress',
  Completed: 'badge--status-completed',
  Low: 'badge--priority-low',
  Medium: 'badge--priority-medium',
  High: 'badge--priority-high',
};

export function Badge({ value, label }) {
  const modifier = VARIANT_CLASSES[value] || '';
  return <span className={`badge ${modifier}`}>{label || value}</span>;
}
