# Customization guide

This guide takes the starter from a local demo to a router shaped around your application. Complete the steps in order; each step leaves the project runnable.

## 1. Replace the product identity

- Update the `<title>` and description in `index.html`.
- Adjust the brand, workspace name, profile, and navigation labels in `src/App.tsx`.
- Replace the demonstration dashboard copy with language that matches your product.
- Keep labels short and make the empty, loading, error, and success states explicit.

## 2. Define a real model catalog

Edit `defaultModels` in `src/lib/router.ts`. Each `ModelOption` includes:

| Field | Meaning |
| --- | --- |
| `id` | Stable internal identifier used by your adapter map |
| `name` | Human-readable model name |
| `provider` | Provider or deployment label |
| `tasks` | Task classes the model can handle |
| `inputCost`, `outputCost` | Your current price per million tokens, in a consistent currency |
| `latencyMs` | A measured latency estimate for your own workload |
| `quality` | Your evaluation score on a documented scale |
| `available` | Health or rollout gate supplied by your backend |

The values shipped in the starter are illustrative only. Do not use them for billing, promises, or live routing.

## 3. Replace task inference

`inferTask()` is intentionally a small keyword-based example. For a real workload, consider an explicit task field from your application, deterministic product metadata, or a small classifier with its own latency and privacy tradeoffs. Avoid classifying sensitive prompt content unless you have a clear need and data policy.

## 4. Make route constraints explicit

`routeRequest()` currently filters by availability, task capability, excluded models, and an optional input-cost ceiling, then scores remaining candidates. Before ranking, consider hard constraints such as:

- Data residency and customer allowlists.
- Context-window, modality, and structured-output requirements.
- Provider health, maintenance windows, and rollout percentages.
- Maximum request cost, token limits, and customer budgets.
- Service-level requirements, model deprecation, and feature flags.

If no model is eligible, return a typed failure or invoke a documented fallback. Never silently ignore a hard constraint to make a request succeed.

## 5. Add provider adapters on the server

Create a server endpoint that authenticates the caller, validates a request, asks the router for a decision, and dispatches to a server-side provider adapter. Map stable internal model IDs to provider SDK calls in server-only code. Keep credentials in environment variables or a managed secret store; never place them in `VITE_*` variables or browser bundles.

The frontend examples use `/api/route` as a same-origin contract. Build that endpoint in your chosen backend and configure your deployment platform or development proxy to send the request to it.

## 6. Add operational safeguards

- Set request and provider timeouts.
- Bound retries, and retry only operations that are safe to retry.
- Add per-user rate limits and spend/token ceilings.
- Define fallback behavior for rate limits, timeouts, and provider outages.
- Record the selected model, policy version, route reason, latency, and outcome.
- Minimize sensitive request logging; define retention and deletion policies.

## 7. Test with representative traffic

Start with unit tests for routing constraints and classification. Add adapter contract tests, provider failure tests, and evaluation fixtures that cover real prompt shapes without exposing production data. Compare quality, cost, and latency on the same workload before changing policy weights.

## 8. Ship a controlled rollout

Use staging credentials and budgets first. Add health checks and dashboards, then roll out gradually with a kill switch or policy rollback. Revisit model metadata whenever provider pricing, versions, or availability changes. For the in-app walkthrough, open **Guides → Deployment**; the full checklist is in [`DEPLOYMENT.md`](DEPLOYMENT.md).
