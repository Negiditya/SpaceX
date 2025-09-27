import { render, screen, fireEvent } from '@testing-library/react';
import { vi, describe, test, expect } from 'vitest';
import '@testing-library/jest-dom';
import Filters from '../src/components/Filters';

describe('Filters Component', () => {
    const mockProps = {
        search: '',
        setSearch: vi.fn(),
        years: [2022, 2021],
        yearFilter: '',
        setYearFilter: vi.fn(),
        successOnly: false,
        setSuccessOnly: vi.fn(),
        showFavs: false,
        setShowFavs: vi.fn()
    };

    test('calls setSearch when typing in search input', () => {
        render(<Filters {...mockProps} />);

        const searchInput = screen.getByPlaceholderText(/search mission/i);
        fireEvent.change(searchInput, { target: { value: 'test' } });

        expect(mockProps.setSearch).toHaveBeenCalledWith('test');
    });

    test('renders year options correctly', () => {
        render(<Filters {...mockProps} />);

        expect(screen.getByText('2022')).toBeInTheDocument();
        expect(screen.getByText('2021')).toBeInTheDocument();
    });
});