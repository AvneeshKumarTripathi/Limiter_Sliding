# user-auth (Day26)

Small Express + MongoDB user-auth demo used in this workspace.

## Overview
Simple Node/Express app demonstrating user authentication with MongoDB (Mongoose), password hashing (bcrypt), and JWT-based tokens.

## Quick start (Windows cmd.exe)

1. Install dependencies (from this project folder):

```bash
cd Webdev\Day26
npm install
```

2. Create or review the `.env` file in this folder. The project expects at least these variables:

```
DB_URL=your-mongodb-connection-string
SECRET_KEY=your-jwt-secret
PORT=3000
```

3. Run the app:

```bash
node index.js
```

> Tip: add a `start` script to `package.json` for convenience:

```json
"scripts": {
  "start": "node index.js",
  "dev": "nodemon index.js"
}
```

## Key files
- `index.js` — application entry point (Express server)
- `database.js` — mongoose connection helper
- `modules/` — route handlers and models (user model, auth routes)
- `.env` — environment variables (DB connection, secret)

## Endpoints & behavior
The project typically implements: register, login, token generation/verification, and protected routes. Inspect files under `modules/` and `index.js` for exact route paths and payloads.

## Troubleshooting
- MongoDB connection issues: verify `DB_URL` and that your IP is allowed in Atlas.
- If JWT fails, check `SECRET_KEY` and token expiry handling in the code.

## Contributing / changes
- Keep changes limited to this folder unless you update shared files in the repository.
- I can add a `start` script and a `dev` script using `nodemon`, and generate example curl requests for the API if you want.

"# user-auth-redis" 
"# user-auth-redis" 
