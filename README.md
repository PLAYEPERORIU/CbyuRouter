# CbyuRouter

A practical React and TypeScript starter for building your own LLM router. CbyuRouter gives you a clean workspace UI, a small explainable routing core, and a step-by-step path from sample policy to a production-minded integration.

> The included router is a local demonstration. It does not call model providers. Connect your own server-side adapters before using real models.

## What is included

- A responsive React workspace with an overview, model catalog, routing policy, playground, and guides.
- A typed routing core with task inference, capability filtering, cost constraints, and three scoring modes.
- A local playground that updates route decisions without sending prompt data anywhere.
- A six-step customization guide, architecture notes, API contract, deployment checklist, and security guidance.
- Unit tests for routing behavior and production build/type-check scripts.

## Quick start

**Requirements:** Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. No provider account or API key is needed for the demo.

## Project scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run typecheck` | Check TypeScript project references |
| `npm test` | Run the routing unit tests |
| `npm run build` | Type-check and build the static application |
| `npm run preview` | Serve the production build locally |

## Customize it

1. **Set your product identity.** Change the document title and metadata in `index.html`, then update the workspace copy and navigation in `src/App.tsx`.
2. **Describe your actual models.** Replace the sample catalog in `src/lib/router.ts`. Use measured costs, task capabilities, latency, quality, and availability from your own providers.
3. **Design your policy.** Adapt `inferTask` and `routeRequest` to your workload. Add hard limits and eligibility filters before ranking models.
4. **Add provider adapters on a server.** The frontend is deliberately provider-agnostic. Build a protected API endpoint and keep all credentials on the server.
5. **Add production controls.** Implement request validation, token and spend caps, timeouts, retries, fallbacks, rate limits, and appropriate observability.
6. **Test your assumptions.** Expand `tests/router.test.ts` with your expected routes, constraints, outages, and fallback behavior.

See [`docs/CUSTOMIZATION.md`](docs/CUSTOMIZATION.md) for the detailed walkthrough and [`docs/SECURITY.md`](docs/SECURITY.md) before handling real traffic.

## Repository map

```text
src/
  App.tsx              Workspace UI and interactive guide views
  main.tsx             React entry point
  styles.css           Design system and responsive layout
  lib/router.ts        Typed model catalog and route selection
server/                Add your API and provider adapters here
 tests/                Router unit tests
 docs/                 Setup, customization, architecture, API, security, deployment
```

## Design principles

- **Explain every route.** Keep a human-readable reason with each selection.
- **Separate policy from transport.** The route function chooses; a server adapter calls a vendor.
- **Keep secrets server-side.** The browser is not a trusted place for provider keys.
- **Measure before optimizing.** Sample values are placeholders, not live benchmarks.

## License

This project is available under the MIT License. See [`LICENSE`](LICENSE).
