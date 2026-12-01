# Service pulse dashboard

Decision-first dashboard for the supplied 30-day service usage export. Uses Node.js built-ins only.

## Run

```sh
npm start
```

Open http://localhost:3000. Requires Node.js 18 or newer. Run data checks with `npm test`.

## API

- `GET /api/records` accepts `service`, `from`, `to`, and `q` query parameters.
- `GET /api/services` returns normalized service names.
- `GET /api/summary` returns totals and date bounds for the same filters.

## Data notes

Service labels are trimmed and lowercased; exact duplicate rows are removed (including the repeated 2026-10-12 payments row). Negative cost and missing p95 latency are represented as unavailable and omitted from cost totals and latency averages. Malformed dates and rows without valid nonnegative request/error counts are skipped. Dates are sorted. The 2026-10-19 `Payments-API` row has a payload unlike the other payments record; its casing is normalized, but it is retained under payments rather than silently reassigned, so two payments records can appear on that date.

The trend cue compares the latest five daily records against the previous five and is a review signal, not an incident detector.

## One thing I’d change next

Give every service a stable source identifier and publish a data-quality report so ambiguous labels can be corrected without guessing.
