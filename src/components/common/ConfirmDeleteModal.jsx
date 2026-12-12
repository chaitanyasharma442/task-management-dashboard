import React, { useEffect, useRef } from 'react';

export function ConfirmDeleteModal({ task, onConfirm, onCancel }) {
  const cancelButtonRef = useRef(null);

  useEffect(() => {
    cancelButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        className="modal modal--sm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-modal-title"
        aria-describedby="delete-modal-desc"
      >
        <h2 id="delete-modal-title" className="modal__title">
          Delete Task?
        </h2>
        <p id="delete-modal-desc" className="modal__body">
          Are you sure you want to permanently delete{' '}
          <strong>&ldquo;{task.title}&rdquo;</strong>? This action cannot be undone.
        </p>

        <div className="modal__actions">
          <button
            ref={cancelButtonRef}
            type="button"
            className="btn btn--secondary"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => onConfirm(task.id)}
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}
