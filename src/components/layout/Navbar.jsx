import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useTasks } from '../../hooks/useTasks';

export function Navbar() {
  const { summary } = useTasks();

  return (
    <aside className="app-sidebar">
      <Link to="/" className="sidebar__brand">
        <span className="sidebar__logo" aria-hidden="true">✓</span>
        <span className="sidebar__title">TaskFlow</span>
      </Link>

      <nav className="sidebar__nav" aria-label="Main navigation">
        <span className="sidebar__section-label">Workspace</span>
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
          }
        >
          <svg className="sidebar-link__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="11.5" y="3" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="3" y="11.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            <rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span>Dashboard</span>
          <span className="sidebar-link__count" aria-label={`${summary.total} total tasks`}>
            {summary.total}
          </span>
        </NavLink>

        <NavLink
          to="/tasks/new"
          className={({ isActive }) =>
            `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
          }
        >
          <svg className="sidebar-link__icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
          <span>New task</span>
        </NavLink>
      </nav>

    </aside>
  );
}
