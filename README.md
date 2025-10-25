# user-auth (rate-limited)

This folder contains a Node/Express-based user-auth example with Redis-driven features and a lightweight rate-limiter middleware.

Summary of what's special in Day28
- Redis-backed utilities: the project uses Redis (see `config/redisClint.js`) for token blacklisting and rate limiting.
- Rate limiter middleware: `middleware/rateLimiter.js` implements a per-IP counter stored in Redis (10 requests per 60 seconds default).

Quick start (Windows cmd.exe)

1. Install dependencies in this project folder:

```bash
cd Webdev\Day28
npm install
```

2. Environment variables

This project expects a `.env` file with at least the same variables used elsewhere in the repo (MongoDB, JWT secret, port). Example minimal variables:

```
DB_URL=your-mongodb-connection-string
SECRET_KEY=your-jwt-secret
PORT=3000
# Optional: add Redis credentials here instead of hardcoding
REDIS_HOST=...
REDIS_PORT=...
REDIS_USERNAME=...
REDIS_PASSWORD=...
```

3. Start the server

```bash
node index.js
```

Tip: add convenience scripts to `package.json`:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

Key files
- `index.js` — application entry point (may be in this folder; if missing, see parent folders)
- `config/redisClint.js` — Redis client and connect helper (currently contains inline credentials; move them to `.env` for safety)
- `middleware/rateLimiter.js` — per-IP rate limiting middleware (uses Redis INCR/EXPIRE)
- `routes/` — route handlers (auth routes expected similar to other days)

Rate limiter details
- Behavior: increments a counter per `req.ip` using Redis INCR. First request sets TTL to 60s. If requests > 10 within the window, response is HTTP 429.
- Configurable knobs:
  - Window length: change the `expire(ip, 60)` TTL value in `middleware/rateLimiter.js`.
  - Max requests: change the numeric threshold `if (requests > 10)`.
- Usage example (attach to a route):

```javascript
import rateLimiter from './middleware/rateLimiter.js';
import express from 'express';

const router = express.Router();

router.post('/login', rateLimiter, loginHandler);
```

Security note
- `config/redisClint.js` currently contains hardcoded Redis credentials. Move these to environment variables (recommended keys above) and update `redisClint.js` to read from `process.env` to avoid committing secrets.

Troubleshooting
- Redis connection failures: check credentials and that Redis allows connections from your IP. Use `connectRedis()` on startup to initialize the connection.
- Rate limiter returns 429 too early: verify that Redis TTL and counting are functioning and that the same client IP is being observed (behind proxies you may need to trust proxy headers and use `req.ip` properly).

Example curl usage (if auth endpoints exist)

Register (example):

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"secret123"}' \
  -c cookiejar.txt
```

If you'd like, I can:
- Add `start`/`dev` scripts to `Webdev/Day28/package.json`.
- Move Redis credentials into `.env` and update `config/redisClint.js` to read env vars.
- Add a short code snippet demonstrating how to wire `connectRedis()` in `index.js` and enable the rate limiter on specific routes.
