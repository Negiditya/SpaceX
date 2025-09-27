import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, test, expect, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import Home from '../src/pages/Home';

// Mock the store
vi.mock('../src/store/launchStore', () => ({
    __esModule: true,
    default: () => ({
        launches: [
            {
                id: '1',
                name: 'Test Mission 1',
                date_utc: '2022-01-01T12:00:00Z',
                success: true,
                links: { patch: { small: 'test.jpg' }, wikipedia: 'test.com' }
            },
            {
                id: '2',
                name: 'Failed Mission',
                date_utc: '2021-01-01T12:00:00Z',
                success: false,
                links: {}
            }
        ],
        loading: false,
        error: null,
        fetchLaunches: vi.fn(),
        favorites: ['1'],
        toggleFavorite: vi.fn()
    })
}));

// Mock the useDebounce hook to return the value immediately (no delay)
vi.mock('../src/hooks/useDebounce', () => ({
    useDebounce: (value) => value  // Return value immediately, no debounce
}));

describe('Home Page Tests', () => {

    // Test 1: Rendering and filtering the list
    test('renders launch list and filters by success', async () => {
        render(<Home />);

        // Check if launches are rendered
        expect(screen.getByText('Test Mission 1')).toBeInTheDocument();
        expect(screen.getByText('Failed Mission')).toBeInTheDocument();

        // Test successful only filter
        const successCheckbox = screen.getByLabelText('Successful only');
        fireEvent.click(successCheckbox);

        // Should show only successful mission
        expect(screen.getByText('Test Mission 1')).toBeInTheDocument();
        expect(screen.queryByText('Failed Mission')).not.toBeInTheDocument();
    });

    // Test 2: Search functionality (fixed with mock debounce)
    test('filters launches by search term', () => {
        render(<Home />);

        const searchInput = screen.getByPlaceholderText(/search mission/i);
        fireEvent.change(searchInput, { target: { value: 'Test Mission' } });

        // Now it should work since we mocked useDebounce to return immediately
        expect(screen.getByText('Test Mission 1')).toBeInTheDocument();
        expect(screen.queryByText('Failed Mission')).not.toBeInTheDocument();
    });

    // Test 3: Detail view rendering (fixed by checking modal content specifically)
    test('opens detail modal when clicking view details', () => {
        render(<Home />);

        const detailButton = screen.getAllByText('View details')[0];
        fireEvent.click(detailButton);

        // Modal should open with mission details
        expect(screen.getByRole('dialog')).toBeInTheDocument();
        // Check for modal-specific content instead of just the mission name
        expect(screen.getByText('No details available.')).toBeInTheDocument();
        expect(screen.getByText('Wikipedia')).toBeInTheDocument();
    });
});