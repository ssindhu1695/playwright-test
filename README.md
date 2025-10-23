# Board Test - Playwright Data-Driven Suite

This project is a small Playwright + TypeScript test suite that runs data-driven tests against a demo Project Board app.

Prereqs:
- Node.js (16+)

Install and run:

```powershell
npm install
npx playwright install
npm test
```

Tests are defined in `tests/board.spec.ts` and driven by `tests/data/testCases.json`.
