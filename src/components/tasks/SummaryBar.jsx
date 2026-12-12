import React from 'react';

export function SummaryBar({ summary }) {
  const cards = [
    {
      key: 'total',
      label: 'Total Tasks',
      value: summary.total,
    },
    {
      key: 'todo',
      label: 'To Do',
      value: summary.todo,
    },
    {
      key: 'inProgress',
      label: 'In Progress',
      value: summary.inProgress,
    },
    {
      key: 'completed',
      label: 'Completed',
      value: summary.completed,
    },
  ];

  return (
    <section className="summary-grid" aria-label="Task summary">
      {cards.map((card) => (
        <div key={card.key} className="summary-card">
          <span className="summary-card__label">{card.label}</span>
          <strong className="summary-card__value" data-testid={`summary-${card.key}`}>
            {card.value}
          </strong>
        </div>
      ))}
    </section>
  );
}
