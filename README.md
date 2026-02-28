# Hello World Google Replica

A React-based web application that replicates Google's homepage design with "Hello World" branding. The application provides a familiar search interface that redirects queries to Google's search service while maintaining visual consistency with Google's design patterns.

## Features

- Clean, minimalist design matching Google's homepage
- "Hello World" branding instead of Google logo
- Functional search interface with Google search redirection
- Responsive design for different screen sizes
- Property-based testing with fast-check
- Unit testing with React Testing Library

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

### Building

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/     # React components
├── utils/         # Utility functions
├── styles/        # Additional CSS files
├── test/          # Test setup and utilities
├── App.jsx        # Main application component
├── App.css        # Application styles
├── index.css      # Global styles
└── main.jsx       # Application entry point
```

## Technologies Used

- **React 19** - UI library
- **Vite** - Build tool and development server
- **Vitest** - Testing framework
- **React Testing Library** - Component testing utilities
- **fast-check** - Property-based testing library
- **jsdom** - DOM environment for testing

## Requirements Implemented

This project implements all requirements from the specification:
- Display "Hello World" branding (Requirement 1)
- Provide search input functionality (Requirement 2)
- Execute search operations (Requirement 3)
- Maintain visual consistency (Requirement 4)
- Handle search query processing (Requirement 5)