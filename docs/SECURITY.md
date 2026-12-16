# Security notes

The UI and router metadata in this repository are a frontend starter, not a complete secure LLM service. Before connecting providers, implement the following protections in a trusted server environment.

## Secrets and network boundaries

- Keep provider keys out of the repository, browser storage, source maps, and all `VITE_*` variables.
- Load credentials from server environment variables or a managed secret store.
- Make provider requests only from your backend. Do not let clients choose arbitrary URLs or provider endpoints.
- Restrict CORS to known application origins and use TLS in production.

## Request protection

- Authenticate users and authorize access to models, data regions, and budgets.
- Validate request size, content types, task values, model IDs, and policy values.
- Apply rate limits, concurrency limits, token ceilings, and spend limits.
- Set timeouts and bounded retries; guard against retry storms and duplicate side effects.
- Avoid unsafe interpolation of untrusted input into system instructions or tool execution.

## Data handling

- Do not log full prompts or model outputs unless necessary and disclosed.
- Redact personal data and credentials from errors and telemetry.
- Define retention, deletion, and access policies for any stored request data.
- Review provider data-use, retention, residency, and training settings for your use case.

## Operations

- Use separate credentials and budgets for development, staging, and production.
- Monitor spend, latency, failures, provider rate limits, and fallback rates.
- Keep an operational kill switch and a documented rollback path for routing policy changes.
- Review dependencies and update them through your normal security process.
