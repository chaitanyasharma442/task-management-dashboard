import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('AppLayout routing', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('keeps hook order stable when navigating to a modal route', async () => {
    const user = userEvent.setup();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    await user.click(
      within(screen.getByRole('navigation', { name: 'Main navigation' })).getByRole(
        'link',
        { name: 'New task' }
      )
    );

    expect(screen.getByRole('dialog', { name: 'Create task' })).toBeInTheDocument();
    expect(consoleError.mock.calls.flat().join(' ')).not.toMatch(
      /Rendered (?:fewer|more) hooks|change in the order of Hooks/i
    );
  });
});
