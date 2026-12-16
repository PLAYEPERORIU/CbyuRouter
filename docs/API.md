# API contract sketch

The starter does not ship an API server. The following same-origin contract is a starting point for your backend; adapt authentication, validation, and response details to your application.

## `POST /api/route`

Request:

```json
{
  "prompt": "Summarize this report in three points.",
  "task": "general",
  "mode": "balanced",
  "maxCostPerMillion": 2.5
}
```

Suggested response:

```json
{
  "requestId": "req_example",
  "model": "open-general",
  "provider": "community",
  "status": "completed",
  "output": "...",
  "usage": {
    "inputTokens": 120,
    "outputTokens": 48
  },
  "routing": {
    "policy": "balanced-v1",
    "reason": "Best balance of quality, speed, and cost for general."
  }
}
```

Suggested error shape:

```json
{
  "error": {
    "code": "NO_ELIGIBLE_MODEL",
    "message": "No model is available for this request."
  },
  "requestId": "req_example"
}
```

## Contract guidance

- Validate all fields and enforce size limits before processing.
- Authenticate and authorize before accessing provider credentials.
- Treat model IDs and policy modes as allowlisted values, not arbitrary provider URLs.
- Do not expose provider error details or secrets in public responses.
- Use request IDs for support and observability; avoid logging raw prompts by default.
- Return usage and route metadata only when available and verified.
- Make streaming, cancellation, and partial responses explicit additions rather than implicit behavior.
