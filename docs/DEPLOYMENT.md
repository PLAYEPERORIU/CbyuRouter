# Deployment checklist

CbyuRouter builds to static assets with Vite. A production router also needs a backend API and provider adapters; those are not included in this frontend starter. The app includes an interactive companion at **Guides → Deployment**; this document is the complete release checklist.

## Build the frontend

```bash
npm ci
npm run typecheck
npm test
npm run build
```

The generated static application is written to `dist/`. Serve it from your chosen static host or place it behind your application gateway.

## Connect the API

The browser-side integration sketch uses a same-origin path such as `/api/route`. Configure your application gateway or hosting platform to forward this path to your backend. Avoid cross-origin credential exposure and configure a strict origin policy.

## Release checklist

- [ ] Production build and all tests pass.
- [ ] The frontend has no provider credentials or private configuration.
- [ ] Server validates, authenticates, rate-limits, and applies spend controls.
- [ ] Provider timeouts, bounded retries, and tested fallbacks are configured.
- [ ] Health, cost, latency, and error dashboards are available.
- [ ] Sensitive prompt logging is disabled or governed by an explicit policy.
- [ ] Model IDs, prices, capabilities, and limits are verified for the target environment.
- [ ] Rollback and incident response procedures are documented.
