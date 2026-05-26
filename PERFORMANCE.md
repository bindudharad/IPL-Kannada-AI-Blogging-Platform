# Performance Notes

This app is optimized to hit a fast warm-cache response profile and keep AI work off the request path.

## Backend improvements

- Redis-backed read cache with in-memory fallback
- Prefix-based cache invalidation when articles change
- CDN-ready caching headers on hot routes
- Two-stage BullMQ pipeline:
  - stage one creates a short article fast
  - stage two expands it in the background
- Queue retries with exponential backoff

## Frontend improvements

- Client-only live ticker can be lazy loaded
- Optimized placeholder imagery via `next/image`
- Route loading skeleton for faster perceived load
- Cached API fetches with tuned revalidation

## Example benchmark targets

These are example targets for a small production deployment behind a CDN. They are illustrative, not measured load-test numbers from this workspace.

| Route | Cold target | Warm target |
|---|---:|---:|
| `/api/live-match` | 300-600 ms | 40-90 ms |
| `/api/articles` | 350-700 ms | 60-120 ms |
| `/api/articles/:id` | 350-800 ms | 70-140 ms |
| `/` first render | 1.1-1.8 s | 0.6-1.1 s |
| `/article/[slug]` first render | 1.0-1.7 s | 0.7-1.2 s |

## Production note

To stay under 2 seconds consistently, put the frontend behind a CDN, keep Redis in the same region as the API, and move queue workers to a dedicated process once traffic grows.
