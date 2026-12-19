# E-Volve backend security configuration

Configure these variables in the backend hosting provider:

- `MONGO_URI`: production MongoDB connection string.
- `ADMIN_API_KEY`: randomly generated secret of at least 32 characters.
- `ALLOWED_ORIGINS`: comma-separated exact browser origins.

The user-data listing route and magazine upload/delete routes require the `X-Admin-Api-Key` header. Keep this secret on a trusted server; never expose it through Vite/React environment variables or browser JavaScript. A browser-based admin panel should use an authenticated server-side proxy. Public magazine reads and visitor tracking remain available.
