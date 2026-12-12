import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import App from '../App';
import { STORAGE_KEY } from '../constants/taskOptions';

function renderApp(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  );
}

describe('Task Management Dashboard (Routing + Global Context + RHF + Zod)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('displays empty state and zero summary counts on initial dashboard load', () => {
    renderApp('/');

    expect(screen.getByText(/no tasks created yet/i)).toBeInTheDocument();
    expect(screen.getByTestId('summary-total')).toHaveTextContent('0');
    expect(screen.getByTestId('summary-todo')).toHaveTextContent('0');
    expect(screen.getByTestId('summary-inProgress')).toHaveTextContent('0');
    expect(screen.getByTestId('summary-completed')).toHaveTextContent('0');
  });

  it('validates title (3-100 chars after trim) and description (<=500 chars) via Zod + React Hook Form', async () => {
    const user = userEvent.setup();
    renderApp('/tasks/new');

    expect(screen.getByRole('dialog', { name: /create task/i })).toBeInTheDocument();

    const titleInput = screen.getByLabelText(/^title/i);
    const descInput = screen.getByLabelText(/^description/i);
    const submitBtn = screen.getByRole('button', { name: /add task/i });

    // Whitespace-only title
    await user.type(titleInput, '   ');
    await user.click(submitBtn);
    expect(await screen.findByText(/title is required/i)).toBeInTheDocument();

    // Too short after trimming
    await user.clear(titleInput);
    await user.type(titleInput, '  ab  ');
    await user.click(submitBtn);
    expect(await screen.findByText(/at least 3 characters/i)).toBeInTheDocument();

    // Description exceeding 500 characters
    await user.clear(titleInput);
    await user.type(titleInput, 'Valid Task Title');
    fireEvent.change(descInput, { target: { value: 'a'.repeat(501) } });
    await user.click(submitBtn);
    expect(await screen.findByText(/cannot exceed 500 characters/i)).toBeInTheDocument();
  });

  it('creates a task with defaults, clears the form, persists to localStorage, and displays on Dashboard', async () => {
    const user = userEvent.setup();
    const { unmount } = renderApp('/tasks/new');

    const titleInput = screen.getByLabelText(/^title/i);
    const descInput = screen.getByLabelText(/^description/i);

    await user.type(titleInput, '  Build Auth Service  ');
    await user.type(descInput, 'Implement JWT refresh rotation');
    await user.click(screen.getByRole('button', { name: /add task/i }));

    expect(await screen.findByText(/task created:/i)).toBeInTheDocument();
    expect(titleInput).toHaveValue('');
    expect(descInput).toHaveValue('');

    // Navigate back to Dashboard
    await user.click(screen.getByRole('link', { name: /go to dashboard/i }));
    expect(screen.getByText('Build Auth Service')).toBeInTheDocument();
    expect(screen.getByTestId('summary-total')).toHaveTextContent('1');
    expect(screen.getByTestId('summary-todo')).toHaveTextContent('1');

    // Simulate reload
    unmount();
    renderApp('/');
    expect(screen.getByText('Build Auth Service')).toBeInTheDocument();
  });

  it('combines search and filters with AND logic while keeping summary counts unchanged', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        {
          id: 'task-1',
          title: 'Fix Payment Gateway',
          description: 'Handle timeout retries',
          status: 'In Progress',
          priority: 'High',
          createdAt: '2026-12-10T10:00:00.000Z',
        },
        {
          id: 'task-2',
          title: 'Update Footer Links',
          description: 'Add privacy policy URL',
          status: 'To Do',
          priority: 'Low',
          createdAt: '2026-12-11T10:00:00.000Z',
        },
      ])
    );

    renderApp('/');

    await user.type(screen.getByLabelText(/search by title/i), 'payment');
    await user.selectOptions(screen.getByLabelText(/^status$/i), 'In Progress');
    await user.selectOptions(screen.getByLabelText(/^priority$/i), 'High');

    expect(screen.getByText('Fix Payment Gateway')).toBeInTheDocument();
    expect(screen.queryByText('Update Footer Links')).not.toBeInTheDocument();

    // Summary reflects ALL stored tasks
    expect(screen.getByTestId('summary-total')).toHaveTextContent('2');
    expect(screen.getByTestId('summary-todo')).toHaveTextContent('1');
    expect(screen.getByTestId('summary-inProgress')).toHaveTextContent('1');

    // Trigger no-matches state
    await user.clear(screen.getByLabelText(/search by title/i));
    await user.type(screen.getByLabelText(/search by title/i), 'does-not-exist');
    expect(screen.getByText(/no matching tasks found/i)).toBeInTheDocument();
  });

  it('navigates to edit page, updates a task, changes status inline, and deletes after confirmation', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        {
          id: 'task-edit-1',
          title: 'Draft Wireframes',
          description: 'Initial dashboard layout',
          status: 'To Do',
          priority: 'Medium',
          createdAt: '2026-12-10T10:00:00.000Z',
        },
      ])
    );

    renderApp('/');

    // Inline status update
    await user.selectOptions(
      screen.getByLabelText(/change status for draft wireframes/i),
      'Completed'
    );
    expect(screen.getByTestId('summary-completed')).toHaveTextContent('1');

    // Navigate to Edit page
    await user.click(screen.getByRole('link', { name: /^edit$/i }));
    const titleInput = screen.getByLabelText(/^title/i);
    await user.clear(titleInput);
    await user.type(titleInput, 'Finalize Wireframes');
    await user.selectOptions(screen.getByLabelText(/^priority/i), 'High');
    await user.click(screen.getByRole('button', { name: /save changes/i }));

    // Lands on Task Detail page
    expect(await screen.findByRole('heading', { name: 'Finalize Wireframes' })).toBeInTheDocument();
    expect(screen.getByRole('dialog', { name: /task details/i })).toBeInTheDocument();
    expect(screen.getByText(/high priority/i)).toBeInTheDocument();

    // Delete with confirmation
    await user.click(screen.getByRole('button', { name: /^delete$/i }));
    const confirmDialog = screen.getByRole('alertdialog');
    await user.click(
      within(confirmDialog).getByRole('button', { name: /confirm delete/i })
    );

    expect(await screen.findByText(/no tasks created yet/i)).toBeInTheDocument();
  });

  it('recovers gracefully from corrupted localStorage data using Zod validation', () => {
    window.localStorage.setItem(STORAGE_KEY, '{broken-json');
    renderApp('/');

    expect(screen.getByRole('alert')).toHaveTextContent(/could not read saved tasks/i);
    expect(screen.getByText(/no tasks created yet/i)).toBeInTheDocument();
  });
});
