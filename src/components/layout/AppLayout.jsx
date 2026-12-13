import React from 'react';
import { Outlet, useMatch } from 'react-router-dom';
import { Navbar } from './Navbar';
import { WarningBanner } from '../common/WarningBanner';
import { DashboardPage } from '../../pages/DashboardPage';
import { useTasks } from '../../hooks/useTasks';

export function AppLayout() {
  const { storageWarning, dismissWarning } = useTasks();
  const isCreateRoute = Boolean(useMatch('/tasks/new'));
  const isDetailRoute = Boolean(useMatch('/tasks/:id'));
  const isModalRoute = isCreateRoute || isDetailRoute;

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <div className="app-content" aria-hidden={isModalRoute}>
          {storageWarning && (
            <WarningBanner message={storageWarning} onDismiss={dismissWarning} />
          )}
          {isModalRoute ? <DashboardPage /> : <Outlet />}
        </div>
        {isModalRoute && <Outlet />}
      </main>
    </div>
  );
}
