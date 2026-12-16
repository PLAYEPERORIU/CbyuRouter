# Architecture

CbyuRouter separates a routing decision from a provider call. The browser workspace is a demonstration and does not make external model requests.

## Request lifecycle

1. **Validate** — your server authenticates the caller and validates request shape, permissions, budgets, and data constraints.
2. **Classify** — determine required capabilities from trusted application metadata or an explicit task field.
3. **Filter** — remove unavailable or ineligible models using hard constraints.
4. **Rank** — score the remaining candidates for the active policy.
5. **Dispatch** — call the selected provider adapter from the server.
6. **Observe** — record safe operational metadata and the outcome; do not retain prompt content by default.

## Current modules

- `src/lib/router.ts` owns model and request types, sample model metadata, task inference, and deterministic policy selection.
- `src/App.tsx` composes the workspace UI, local playground, and setup guides.
- `src/styles.css` contains the visual system and responsive layout.
- `tests/router.test.ts` exercises the router independently from React and network services.
- `docs/` contains the customization, integration, deployment, and security checklists. The in-app **Guides → Deployment** page summarizes the static build, API boundary, release stages, and launch checks.

## Intentional boundary

The starter omits an API server and vendor SDKs. This prevents demo credentials from being implied and keeps the example portable. Add a backend in the runtime you already operate. Keep its request schema narrow, map internal model IDs to provider adapters server-side, and return a stable response shape to the frontend.

## Growth path

As the project grows, consider extracting policy configuration, adapter contracts, health state, telemetry, and evaluation fixtures into separate modules. Keep the selection function deterministic and testable. Treat policy changes as versioned application behavior, not incidental UI state.
