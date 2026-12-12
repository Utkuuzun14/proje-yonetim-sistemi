import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {expect, it, vi} from 'vitest';
import {apiRequest} from '../api';
import {ProjectMembers} from './ProjectMembers';

vi.mock('../api', async importOriginal => ({
  ...await importOriginal<typeof import('../api')>(),
  apiRequest: vi.fn(),
}));

it('adds a selected user through the project membership endpoint', async () => {
  const existing = {id: 1, name: 'Ayşe', email: 'ayse@example.com'};
  const candidate = {id: 2, name: 'Deniz', email: 'deniz@example.com'};
  vi.mocked(apiRequest).mockResolvedValueOnce([existing, candidate]).mockResolvedValueOnce(undefined);
  const reload = vi.fn();
  render(<ProjectMembers id={7} members={[existing]} reload={reload} />);
  await screen.findByRole('option', {name: /Deniz/});
  expect(screen.queryByRole('option', {name: /Ayşe/})).not.toBeInTheDocument();
  await userEvent.selectOptions(screen.getByRole('combobox'), '2');
  await userEvent.click(screen.getByRole('button', {name: 'Üye ekle'}));
  expect(apiRequest).toHaveBeenCalledWith('/projects/7/members', expect.objectContaining({
    method: 'POST', auth: true, body: {userId: 2},
  }));
  expect(reload).toHaveBeenCalledOnce();
});
