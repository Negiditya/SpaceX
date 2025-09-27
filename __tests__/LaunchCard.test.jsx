import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, test, expect } from 'vitest';
import '@testing-library/jest-dom';
import LaunchCard from '../src/components/LaunchCard';

// Mock the store
const mockToggleFavorite = vi.fn();
vi.mock('../src/store/launchStore', () => ({
  __esModule: true,
  default: () => ({
    favorites: ['1'],
    toggleFavorite: mockToggleFavorite
  })
}));

describe('LaunchCard Tests', () => {
  const mockLaunch = {
    id: '1',
    name: 'Test Mission',
    date_utc: '2022-01-01T12:00:00Z',
    success: true
  };

  // Test favorites toggle and persistence  
  test('toggles favorite status when star is clicked', () => {
    render(<LaunchCard launch={mockLaunch} onOpen={() => {}} />);
    
    const favoriteButton = screen.getByLabelText('Toggle favorite');
    fireEvent.click(favoriteButton);
    
    expect(mockToggleFavorite).toHaveBeenCalledWith('1');
  });

  test('shows filled star for favorited launches', () => {
    render(<LaunchCard launch={mockLaunch} onOpen={() => {}} />);
    
    // Should show filled star since launch id '1' is in favorites
    expect(screen.getByText('★')).toBeInTheDocument();
  });
});
