# Rate limiter examples (fixed & sliding window)

This folder demonstrates rate-limiting middleware for Express using Redis as a backing store. It contains two implementations:

- `middleware/rateLimiter.js` — fixed window counter using Redis INCR/EXPIRE (10 requests / 60s by default).
- `middleware/rateLimiterSlidingWindow.js` — sliding-window implementation using a Redis sorted set (zAdd/zCard + zRemRangeByScore).

Purpose: make it easy to try different rate limiting strategies locally and to attach a limiter to specific endpoints (login, register, etc.).

Quick setup (Windows cmd.exe)

1. Install dependencies:

```bash
cd Webdev\Day30
npm install
```

2. Environment variables

Create or update `.env` in this folder. Minimal example:

```
PORT=3000
DB_URL=your-mongodb-connection-string
SECRET_KEY=your-jwt-secret
# Redis (recommended to put credentials here instead of inline in code)
REDIS_HOST=your-redis-host
REDIS_PORT=6379
REDIS_USERNAME=default
REDIS_PASSWORD=your-redis-password
```

3. Start the server

```bash
node index.js
```

Useful scripts (add to `package.json`):

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

Key files & folders

- `index.js` — server entry (wires routes and (optionally) Redis connection)
- `config/redisClint.js` — Redis client and connect helper (move credentials to `.env` for safety)
- `middleware/` — contains `rateLimiter.js` and `rateLimiterSlidingWindow.js` (and other auth utilities)
- `routes/` — route handlers to which you can attach the limiters
- `modules/` — models and helpers (user schema, etc.)

How to use the middlewares

Attach either limiter to any route. Example:

```javascript
import rateLimiter from './middleware/rateLimiter.js';
import slidingLimiter from './middleware/rateLimiterSlidingWindow.js';

router.post('/login', rateLimiter, loginHandler); // fixed-window
router.post('/register', slidingLimiter, registerHandler); // sliding-window
```

Behavior summary

- Fixed window (`rateLimiter.js`): increments a simple counter per IP and sets an expiry. Quick and efficient but can have spikes at window boundaries.
- Sliding window (`rateLimiterSlidingWindow.js`): stores timestamps in a sorted set and removes entries outside the current window; more accurate but slightly heavier.

Testing the rate limiter (curl)

1) Rapidly call a protected endpoint and observe 429 responses when the threshold is exceeded. Example (assumes `/auth/login` exists):

```bash
for i in {1..15}; do curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/auth/login -d '{}' ; done
```

On Windows `cmd.exe` use a PowerShell loop or call curl repeatedly.

Security & cleanup notes

- `config/redisClint.js` may contain inline credentials; move them to `.env` to avoid leaking secrets.
- When using Redis sorted sets for sliding windows, `zRemRangeByScore` is used to trim old entries — ensure the TTL/expiry logic matches your window size.

Want me to do this for you?
- I can add `start`/`dev` scripts to `Webdev/Day30/package.json`.
- I can refactor `config/redisClint.js` to read credentials from `.env` and remove inline secrets.
- I can update `index.js` to call `connectRedis()` on startup and demonstrate wiring the sliding-window limiter on login/register routes.
