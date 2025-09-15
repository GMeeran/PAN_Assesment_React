# Secure Card Management (Frontend)

A tiny React app to create cards and search them by full PAN or last 4 digits.

## Quick Start

- Install: `npm install`
- Run dev server: `npm start` (opens http://localhost:3000)
- Run tests: `npm test`
- Build: `npm run build`

## API

- Update the backend URL in `src/App.js` (`API_BASE_URL`).
- Default: `http://localhost:8083/api`

## Notes

- Inputs accept digits only; PAN is masked by the backend in results.
- The UI shows simple loading and success/error messages.
