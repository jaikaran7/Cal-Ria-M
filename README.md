# Cal-Ria-M

Caliberont Technologies' interactive AI CRM prototype. The default workspace is ready to explore without an account. Use the workspace switcher to try the real estate and education sample data, or open Settings to apply another industry configuration.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Demo changes persist in the current browser. Authentication, integrations, AI, communications, calls, payments and workflow execution are local simulations.

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

Run Playwright against a running dev server. Set `CRM_TEST_URL` for a different server or `CRM_CHROME_PATH` to use an installed Chromium-compatible browser. Screenshots are written to `docs/screenshots`.

See [product scope](docs/PRODUCT_SPEC.md), [implementation status](docs/IMPLEMENTATION_PROGRESS.md) and [QA](docs/QA_REPORT.md).
