# ParseFlow Frontend

ParseFlow is a browser-based coding interface for the ParseFlow mini compiler.

## Features
- Monaco code editor
- ParseFlow language support
- C, C++, and Java editor modes
- Compilation output and error display
- Language selection

## Requirements
- Node.js and npm
- ParseFlow backend running on port 5000

## Installation
Run npm install inside the frontend directory.

## Development
Run npm run dev inside the frontend directory.
Open http://localhost:5173 in your browser.

## Production Build
Run npm run build.

## Lint
Run npm run lint.

## Backend API
The frontend sends compilation requests to http://localhost:5000/api/compile.
