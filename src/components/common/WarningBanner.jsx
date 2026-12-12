import React from 'react';

export function WarningBanner({ message, onDismiss }) {
  return (
    <div className="warning-banner" role="alert">
      <span>{message}</span>
      <button
        type="button"
        className="btn btn--ghost btn--sm"
        onClick={onDismiss}
        aria-label="Dismiss storage warning"
      >
        Dismiss
      </button>
    </div>
  );
}
