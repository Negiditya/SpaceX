# SpaceX Mission Explorer

A React web application for browsing SpaceX launches using the SpaceX public API. Built for the Atmosly React Intern Assessment.

## Features

- **Browse Launches**: Paginated grid (4×3, 12 items per page)
- **Search & Filter**: Debounced search, filter by year/success status
- **Favorites**: Save favorites to localStorage
- **Mission Details**: Modal with patch, description, links
- **Responsive**: Works on desktop and mobile

## Tech Stack

- **React** with hooks
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **Vitest + RTL** - Testing

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm run test

# Build for production
npm run build
```

## Testing

7 tests covering:
- Launch list rendering and filtering
- Favorites toggle and persistence
- Detail modal functionality

Run with `npm run test`

## Known Limitations

- **Missing API Data**: Some missions lack details, images, or links
- **localStorage Only**: Favorites don't sync across devices

## Project Structure

```
src/
├── components/     # Reusable UI components
├── hooks/         # useDebounce custom hook  
├── pages/         # Home page component
├── store/         # Zustand state management
└── __tests__/     # Test files
```

## API

Uses SpaceX API v4: `https://api.spacexdata.com/v4/launches`
