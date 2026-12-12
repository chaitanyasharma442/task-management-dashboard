import React from 'react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="page-narrow">
      <div className="empty-state" role="status">
        <h1 className="empty-state__title">404 — Page Not Found</h1>
        <p className="empty-state__text">
          The page you are looking for does not exist.
        </p>
        <Link to="/" className="btn btn--primary">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
